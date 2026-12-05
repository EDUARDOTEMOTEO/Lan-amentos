import os
import re
import json
import base64
import mimetypes
import xml.etree.ElementTree as ET
from pathlib import Path
import fitz  # PyMuPDF

PASTA_ENTRADA = Path("documentos_lancar")
ARQUIVO_SAIDA = Path("lote_pronto.json")


def limpar_numeros(txt: str) -> str:
    return re.sub(r"\D", "", txt or "")


def codificar_anexo(caminho: Path) -> dict:
    mime, _ = mimetypes.guess_type(caminho.name)
    with open(caminho, "rb") as f:
        b64 = base64.b64encode(f.read()).decode("utf-8")
    return {
        "nome": caminho.name,
        "mime": mime or "application/octet-stream",
        "base64": b64,
    }


def ler_xml_nfe(caminho: Path) -> dict | None:
    try:
        tree = ET.parse(caminho)
        root = tree.getroot()
        ns = {"nfe": "http://www.portalfiscal.inf.br/nfe"}

        def achar(tag):
            el = root.find(f".//nfe:{tag}", ns)
            if el is None:
                el = root.find(f".//{tag}")
            return el.text.strip() if el is not None and el.text else ""

        numero_nf = achar("nNF")
        if not numero_nf:
            return None

        dh_emi = achar("dhEmi") or achar("dEmi")
        data_emissao = ""
        if len(dh_emi) >= 10:
            partes = dh_emi[:10].split("-")
            if len(partes) == 3:
                data_emissao = f"{partes[2]}/{partes[1]}/{partes[0]}"

        inf_nfe = root.find(".//nfe:infNFe", ns) or root.find(".//infNFe")
        chave = ""
        if inf_nfe is not None and "Id" in inf_nfe.attrib:
            chave = limpar_numeros(inf_nfe.attrib["Id"])

        valor = achar("vNF") or achar("vLiq")
        if valor:
            valor = f"{float(valor):.2f}".replace(".", ",")

        return {
            "tipo": "nota",
            "numero_nf": numero_nf.lstrip("0") or numero_nf,
            "serie_nf": achar("serie"),
            "chave_nfe": chave,
            "cnpj_emitente": achar("CNPJ"),
            "nome_emitente": achar("xNome"),
            "data_emissao": data_emissao,
            "valor_liquido": valor,
            "anexo": codificar_anexo(caminho),
        }
    except Exception:
        return None


def ler_pdf(caminho: Path) -> dict:
    texto = ""
    with fitz.open(caminho) as doc:
        for pagina in doc:
            texto += pagina.get_text("text") + "\n"

    txt_lower = texto.lower()

    # Extrai possivel CNPJ
    m_cnpj = re.search(r"\d{2}\.\d{3}\.\d{3}/\d{4}-\d{2}", texto)
    cnpj = limpar_numeros(m_cnpj.group(0)) if m_cnpj else ""

    # Extrai possivel numero de NF
    m_nf = re.search(r"(?:nf-?e?|nota fiscal|documento|n[º°o]\.?)\s*[:\-]?\s*0*(\d{3,9})", txt_lower)
    numero_nf = m_nf.group(1) if m_nf else ""

    # Extrai datas DD/MM/AAAA
    datas = re.findall(r"\b\d{2}/\d{2}/\d{4}\b", texto)

    # Extrai valores monetarios
    valores = re.findall(r"\b\d{1,3}(?:\.\d{3})*,\d{2}\b", texto)
    valor_principal = valores[-1] if valores else ""

    # Linha digitavel de boleto (47 ou 48 digitos com pontos/espacos)
    m_linha = re.search(r"\d{5}[\.\s]?\d{5}[\s]?\d{5}[\.\s]?\d{6}[\s]?\d{5}[\.\s]?\d{6}[\s]?\d[\s]?\d{14}", texto)
    linha_digitavel = limpar_numeros(m_linha.group(0)) if m_linha else ""

    # Classificacao do tipo de PDF
    if linha_digitavel or "linha digitavel" in txt_lower or "nosso numero" in txt_lower or "beneficiario" in txt_lower:
        tipo = "boleto"
    elif "comprovante" in txt_lower or "autenticacao" in txt_lower or "pagamento efetuado" in txt_lower or "pix" in txt_lower:
        tipo = "comprovante"
    elif "autorizacao" in txt_lower or "aprovado" in txt_lower or "de acordo" in txt_lower or "ordem de compra" in txt_lower:
        tipo = "autorizacao"
    else:
        tipo = "nota"

    return {
        "tipo": tipo,
        "numero_nf": numero_nf,
        "cnpj_emitente": cnpj,
        "data_vencimento": datas[-1] if tipo == "boleto" and datas else "",
        "data_emissao": datas[0] if datas else "",
        "valor_liquido": valor_principal,
        "linha_digitavel": linha_digitavel,
        "anexo": codificar_anexo(caminho),
    }


def processar_pasta():
    PASTA_ENTRADA.mkdir(exist_ok=True)
    registros = []

    for arq in sorted(PASTA_ENTRADA.iterdir()):
        if not arq.is_file():
            continue
        ext = arq.suffix.lower()
        if ext == ".xml":
            dados = ler_xml_nfe(arq)
            if dados:
                registros.append(dados)
        elif ext == ".pdf":
            registros.append(ler_pdf(arq))

    # Agrupamento por numero_nf ou por (cnpj + valor)
    grupos = {}
    avulsos = 0

    for reg in registros:
        chave = None
        if reg.get("numero_nf"):
            chave = f"NF_{reg['numero_nf']}"
        elif reg.get("cnpj_emitente") and reg.get("valor_liquido"):
            chave = f"FIN_{reg['cnpj_emitente']}_{reg['valor_liquido']}"
        else:
            avulsos += 1
            chave = f"AVULSO_{avulsos}"

        if chave not in grupos:
            grupos[chave] = {
                "numero_nf": "",
                "serie_nf": "",
                "chave_nfe": "",
                "cnpj_emitente": "",
                "nome_emitente": "",
                "data_emissao": "",
                "data_vencimento": "",
                "valor_liquido": "",
                "linha_digitavel": "",
                "anexos": {},
            }

        g = grupos[chave]
        for campo in ["numero_nf", "serie_nf", "chave_nfe", "cnpj_emitente", "nome_emitente", "data_emissao", "data_vencimento", "valor_liquido", "linha_digitavel"]:
            if reg.get(campo) and not g[campo]:
                g[campo] = reg[campo]

        g["anexos"][reg["tipo"]] = reg["anexo"]

    resultado = {"lancamentos": list(grupos.values())}
    with open(ARQUIVO_SAIDA, "w", encoding="utf-8") as f:
        json.dump(resultado, f, ensure_ascii=False, indent=2)

    print(f"Concluido: {len(resultado['lancamentos'])} lancamento(s) gerado(s) em '{ARQUIVO_SAIDA}'.")


if __name__ == "__main__":
    processar_pasta()