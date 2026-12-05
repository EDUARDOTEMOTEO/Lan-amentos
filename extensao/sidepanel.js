const DESTINOS_DOC = [
  "BOLETO",
  "COMPROVANTE DE PAGAMENTO",
  "EMAIL DE AUTORIZAÇÃO",
  "NFE",
  "ORÇAMENTO",
  "OUTROS"
];

const FLUXOS = [
  "ACESSÓRIOS - GESTÃO DE PROCESSOS",
  "ADM - ASSESSORIA E CONSULTORIA-teste",
  "ADM - CONTRATOS (1ª CONTRATAÇÃO E RENOVAÇÃO)",
  "ADMINISTRAÇÃO - GESTÃO DE PAGAMENTOS",
  "ADMINISTRAÇÃO - LICENÇAS/ALVARÁS/CERTIFICADOS",
  "COBRANÇA - GESTÃO DE PROCESSOS",
  "COMISSIONAMENTO E PREMIAÇÕES - GERENTE DE NOVOS",
  "COMISSIONAMENTO E PREMIAÇÕES - GERENTE DE VD",
  "COMISSIONAMENTO E PREMIAÇÕES - HEAD DE F&I",
  "CONFERÊNCIA DE CRÉDITO FUTURO",
  "CONTABILIDADE - GESTÃO DE PAGAMENTOS",
  "CORRETORA SEGUROS - GESTÃO DE PAGAMENTOS",
  "EMPRESAS SERVIÇOS - GESTÃO DE PAGAMENTOS",
  "ENTRADA DE VEÍCULOS USADOS NO ESTOQUE",
  "FINANCEIRO - ASSESSORIA E CONSULTORIA",
  "HEAD F&I - ASSESSORIA E CONSULTORIA",
  "IMOBILIÁRIA - CONTRATOS DE VENDA",
  "IMOBILIÁRIA - GESTÃO DE PAGAMENTOS",
  "JETOUR VD - VENDA DE VEÍCULOS",
  "LOCADORA - ASSESSORIA E CONSULTORIA",
  "LOCADORA - CAIXA",
  "LOCADORA - CONTRATOS DE LOCAÇÃO",
  "LOCADORA - CONTRATOS DE LOCAÇÃO (RETROATIVOS)",
  "LOCADORA - FLUXO DE CAIXA",
  "LOCADORA - GESTÃO DE PAGAMENTOS",
  "LOCADORA - RENOVAÇÃO DE CONTRATOS DE LOCAÇÃO",
  "LOCADORA - REVISÃO/MANUTENÇÃO DE FROTA",
  "LOCADORA - VENDA DE VEÍCULOS",
  "MG - PAGAMENTOS EXPANSÃO",
  "NOTAS DA SEFAZ",
  "NOVOS - ASSESSORIA E CONSULTORIA",
  "NOVOS - CADASTRO F&I",
  "NOVOS - CANCELAMENTO DE NF",
  "NOVOS - EMISSÃO DE NF DE DEMONSTRAÇÃO - GERENTE",
  "NOVOS - ENTRADA DE NOVOS NO ESTOQUE",
  "NOVOS - ERRATA - NF",
  "NOVOS - GESTÃO DE PAGAMENTOS",
  "NOVOS - TROCA DE FORMA DE PAGAMENTO",
  "PAGAMENTO TAXAS EMPLACAMENTO",
  "PAGAMENTO VEICULOS NOVOS",
  "PAGAMENTOS APOIO FINANCEIRO",
  "PAGAMENTOS MARKETING",
  "PEÇAS - ASSESSORIA E CONSULTORIA",
  "PEÇAS - GESTÃO DE PROCESSOS",
  "PRESTAÇÃO DE CONTAS - VALE",
  "RESSARCIMENTO DE DESPESAS",
  "RH - INVESTIGAÇÃO INTERNA DE ACONTECIMENTOS - v1",
  "RH IMOBILIÁRIA - GESTÃO DE PAGAMENTOS",
  "RH LOCADORA - GESTÃO DE PAGAMENTOS",
  "RH SEGUROS - GESTÃO DE PAGAMENTOS",
  "RH SERVIÇOS - GESTÃO DE PAGAMENTOS",
  "ROYAL ENFIELD - PAGAMENTOS EXPANSÃO",
  "SEMINOVOS - CADASTRO F&I",
  "SEMINOVOS - CANCELAMENTO DE NF",
  "SEMINOVOS - GESTÃO DE PAGAMENTOS",
  "SEMINOVOS - TROCA DE FORMA DE PAGAMENTO",
  "SEMINOVOS - VENDA DE VEÍCULOS",
  "SERVIÇOS - GESTÃO DE PROCESSOS",
  "TI - ASSESSORIA E CONSULTORIA",
  "VD - GESTÃO DE PAGAMENTOS",
  "VENDA EXTERNA VD - ASSESSORIA E CONSULTORIA"
];

const SUBGRUPOS_POR_FLUXO = {
  "NOVOS - ENTRADA DE NOVOS NO ESTOQUE": [
    "NFE DE ENTRADA DE NOVOS NO ESTOQUE"
  ],
  "NOVOS - GESTÃO DE PAGAMENTOS": [
    "COMPRAS AVULSAS DE SEMINOVOS",
    "CONTAS/DESPESAS/ BOLETOS (SEM NF)",
    "CUSTOS SEM VINCULAÇÃO DE PROPOSTA",
    "CUSTOS VINCULADOS À PROPOSTAS",
    "DESPESAS JURÍDICAS",
    "DEVOLUÇÃO COM USADO NA PROPOSTA",
    "DEVOLUÇÃO SEM USADO",
    "NFS DESPESA / SERVICO E CONSUMO",
    "NOVOS - QUITAÇÃO DE USADO/ TC DEVOLUÇÃO",
    "NOVOS - V3/REVISÕES - OUTRAS CONCESSIONÁRIAS",
    "NOVOS - V3/REVISÕES/SERVIÇOS - EMPRESAS DO GRUPO"
  ],
  "PAGAMENTO TAXAS EMPLACAMENTO": [
    "CONCESSIONÁRIA CAMPINA GRANDE",
    "CONCESSIONÁRIA PATOS",
    "CONCESSIONÁRIAS RN",
    "LOCADORA - PAGAMENTO DE TAXAS DE EMPLACAMENTO"
  ],
  "SEMINOVOS - GESTÃO DE PAGAMENTOS": [
    "Compras (e-commerce)",
    "Compras avulsas de seminovos",
    "Contas/despesas/ boletos (sem NF)",
    "Custos sem vinculação de proposta",
    "Custos vinculados à propostas",
    "Despesas jurídicas",
    "Devolução com usado na proposta",
    "Devolução sem usado",
    "Nfs despesa / servico e consumo",
    "Pagamentos de cartório",
    "Peças seminovos",
    "Seminovos - quitação de usado/ tc devolução",
    "Seminovos - s1/revisões - outras concessionárias",
    "Seminovos - s1/revisões/serviços - empresas do grupo"
  ],
  "SERVIÇOS - GESTÃO DE PROCESSOS": [
    "- Serviços - serviços entre empresas do grupo",
    "Compras (e-commerce)",
    "Contas/despesas/ boletos (sem NF)",
    "Nfs despesa / servico e consumo",
    "Peças de oficina - cancelamento de venda (dia seguinte até 24 hrs)",
    "Peças de oficina - cancelamento de venda (mesmo dia até 24 hrs)",
    "Peças de oficina - compra (após 30 dias)",
    "Peças de oficina - devolução de venda (até 30 dias)",
    "Serviços - cancelamento de venda (até dia 9 do mês seguinte)",
    "Serviços - cancelamento de venda (mesmo dia)"
  ],
  "ADMINISTRAÇÃO - GESTÃO DE PAGAMENTOS": [
    "COMPRAS (E-COMMERCE)",
    "COMPRAS DE INSUMOS/BENS (+ DE 5K)",
    "COMPRAS DE INSUMOS/BENS (ATÉ 5K)",
    "COMPRAS DE PATRIMÔNIO",
    "CONTAS/DESPESAS VARIÁVEIS E/OU RATEADAS",
    "DESPESAS DE IMOBILIZADO",
    "DESPESAS DE IMOBILIZADO (COM FINANCEIRO)",
    "DESPESAS DE VIAGEM",
    "DESPESAS DE VIAGEM (COM NF)",
    "DESPESAS DIVERSAS E DE DIRETORIA (SEM NF)",
    "DESPESAS JURÍDICAS ADM E RATEADAS",
    "EVENTOS NÃO COMERCIAIS",
    "PAGAMENTO DE MANUTENÇÃO (+ DE 5K)",
    "PAGAMENTO DE MANUTENÇÃO (ATÉ 5K)",
    "PAGAMENTOS DE CONTRATOS E PRESTADORES DE SERVIÇO",
    "UNIVERSIDADE CHEVROLET"
  ],
  "PEÇAS - GESTÃO DE PROCESSOS": [
    "COMPRAS DE INSUMOS/BENS (ATÉ 5K)",
    "COMPRAS DE INSUMOS/BENS (+ DE 5K)",
    "CONTAS/DESPESAS VARIÁVEIS E/OU RATEADAS",
    "PAGAMENTO DE MANUTENÇÃO (ATÉ 5K)",
    "PAGAMENTOS DE CONTRATOS E PRESTADORES DE SERVIÇO"
  ],
  "CONTABILIDADE - GESTÃO DE PAGAMENTOS": [
    "CONTAS/DESPESAS VARIÁVEIS E/OU RATEADAS",
    "DESPESAS JURÍDICAS ADM E RATEADAS",
    "PAGAMENTOS DE CONTRATOS E PRESTADORES DE SERVIÇO"
  ],
  "TI - ASSESSORIA E CONSULTORIA": [
    "COMPRAS (E-COMMERCE)",
    "COMPRAS DE INSUMOS/BENS (ATÉ 5K)",
    "COMPRAS DE PATRIMÔNIO",
    "CONTAS/DESPESAS VARIÁVEIS E/OU RATEADAS",
    "PAGAMENTOS DE CONTRATOS E PRESTADORES DE SERVIÇO"
  ]
};

const TODOS_SUBGRUPOS = [
  "COMPRA DE TEST DRIVE/FROTA IMOBILIZADA",
  "COMPRAS (E-COMMERCE)",
  "COMPRAS DE INSUMOS/BENS (+ DE 5K)",
  "COMPRAS DE INSUMOS/BENS (ATÉ 5K)",
  "COMPRAS DE PATRIMÔNIO",
  "CONTAS/DESPESAS VARIÁVEIS E/OU RATEADAS",
  "DESPESAS DE IMOBILIZADO",
  "DESPESAS DE IMOBILIZADO (COM FINANCEIRO)",
  "DESPESAS DE VIAGEM",
  "DESPESAS DE VIAGEM (COM NF)",
  "DESPESAS DIVERSAS E DE DIRETORIA (SEM NF)",
  "DESPESAS JURÍDICAS ADM E RATEADAS",
  "EVENTOS NÃO COMERCIAIS",
  "PAGAMENTO DE MANUTENÇÃO (+ DE 5K)",
  "PAGAMENTO DE MANUTENÇÃO (ATÉ 5K)",
  "PAGAMENTOS DE CONTRATOS E PRESTADORES DE SERVIÇO",
  "UNIVERSIDADE CHEVROLET"
];

const TIPOS_DOCUMENTO_POR_SUBGRUPO = {
  "PAGAMENTO DE MANUTENÇÃO (+ DE 5K)": [
    "COMPRAS AVULSAS DE SEMINOVOS",
    "CUSTOS SEM VINCULAÇÃO DE PROPOSTA",
    "NOVOS - QUITAÇÃO DE USADO/ TC DEVOLUÇÃO"
  ]
};

const TIPOS_DOCUMENTO_PORTAL = [
  "COMPRAS (E-COMMERCE)",
  "COMPRAS AVULSAS DE SEMINOVOS",
  "CONTAS/DESPESAS/ BOLETOS (SEM NF)",
  "CUSTOS SEM VINCULAÇÃO DE PROPOSTA",
  "CUSTOS VINCULADOS À PROPOSTAS",
  "DESPESAS JURÍDICAS",
  "DEVOLUÇÃO COM USADO NA PROPOSTA",
  "DEVOLUÇÃO SEM USADO",
  "NFS DESPESA / SERVICO E CONSUMO",
  "NOVOS - QUITAÇÃO DE USADO/ TC DEVOLUÇÃO",
  "NOVOS - V3/REVISÕES - OUTRAS CONCESSIONÁRIAS",
  "NOVOS - V3/REVISÕES/SERVIÇOS - EMPRESAS DO GRUPO",
  "PAGAMENTOS DE CARTÓRIO",
  "PEÇAS SEMINOVOS",
  "SEMINOVOS - QUITAÇÃO DE USADO/ TC DEVOLUÇÃO",
  "SEMINOVOS - S1/REVISÕES - OUTRAS CONCESSIONÁRIAS",
  "SEMINOVOS - S1/REVISÕES/SERVIÇOS - EMPRESAS DO GRUPO"
];

const PERFIS_FLUXO_SUBGRUPO = {
  "NOVOS - ENTRADA DE NOVOS NO ESTOQUE|": {
    mostrarTipoDoc: false,
    tipoDocPadrao: "NFE DE ENTRADA DE NOVOS NO ESTOQUE",
    tiposDoc: ["NFE DE ENTRADA DE NOVOS NO ESTOQUE"],
    perguntas: [
      { id: "data_recebimento", label: "Data de recebimento*", tipo: "text", placeholder: "dd/mm/aaaa", obrigatorio: true },
      { id: "nfe_entrada", label: "NFe de entrada", tipo: "text", placeholder: "Numero da NFe de entrada", obrigatorio: false }
    ],
    stopAfterFields: ["empresa", "tipo_documento", "data_recebimento", "nfe_entrada", "anexos"]
  },
  "NOVOS - GESTÃO DE PAGAMENTOS|": {
    mostrarTipoDoc: true,
    tipoDocPadrao: "",
    tiposDoc: [
      "COMPRAS AVULSAS DE SEMINOVOS",
      "CONTAS/DESPESAS/ BOLETOS (SEM NF)",
      "CUSTOS SEM VINCULAÇÃO DE PROPOSTA",
      "CUSTOS VINCULADOS À PROPOSTAS",
      "DESPESAS JURÍDICAS",
      "DEVOLUÇÃO COM USADO NA PROPOSTA",
      "DEVOLUÇÃO SEM USADO",
      "NFS DESPESA / SERVICO E CONSUMO",
      "NOVOS - QUITAÇÃO DE USADO/ TC DEVOLUÇÃO",
      "NOVOS - V3/REVISÕES - OUTRAS CONCESSIONÁRIAS",
      "NOVOS - V3/REVISÕES/SERVIÇOS - EMPRESAS DO GRUPO"
    ],
    perguntas: [],
    stopAfterFields: ["empresa", "tipo_documento", "dados_pagamento", "anexos"]
  },
  "PAGAMENTO TAXAS EMPLACAMENTO|": {
    mostrarTipoDoc: true,
    tipoDocPadrao: "CONCESSIONÁRIA PATOS",
    tiposDoc: [
      "CONCESSIONÁRIA CAMPINA GRANDE",
      "CONCESSIONÁRIA PATOS",
      "CONCESSIONÁRIAS RN",
      "LOCADORA - PAGAMENTO DE TAXAS DE EMPLACAMENTO"
    ],
    perguntas: [
      { id: "nome_cliente", label: "Nome do Cliente*", tipo: "text", placeholder: "Nome completo do cliente", obrigatorio: true },
      { id: "chassi", label: "Chassi*", tipo: "text", placeholder: "Chassi do veiculo", obrigatorio: true },
      { id: "linha_digitavel", label: "Linha Digitavel de Boleto", tipo: "text", placeholder: "Opcional se ja lido", obrigatorio: false },
      { id: "vencimento", label: "Vencimento*", tipo: "text", placeholder: "dd/mm/aaaa", obrigatorio: true },
      { id: "tipo_credito", label: "Tipo de Credito", tipo: "text", placeholder: "Informe o tipo de credito", obrigatorio: false }
    ],
    stopAfterFields: [
      "empresa",
      "tipo_documento",
      "nome_cliente",
      "chassi",
      "valor",
      "linha_digitavel",
      "vencimento",
      "tipo_credito",
      "anexos"
    ]
  },
  "SEMINOVOS - GESTÃO DE PAGAMENTOS|": {
    mostrarTipoDoc: true,
    tipoDocPadrao: "",
    tiposDoc: [
      "COMPRAS (E-COMMERCE)",
      "COMPRAS AVULSAS DE SEMINOVOS",
      "CONTAS/DESPESAS/ BOLETOS (SEM NF)",
      "CUSTOS SEM VINCULAÇÃO DE PROPOSTA",
      "CUSTOS VINCULADOS À PROPOSTAS",
      "DESPESAS JURÍDICAS",
      "DEVOLUÇÃO COM USADO NA PROPOSTA",
      "DEVOLUÇÃO SEM USADO",
      "NFS DESPESA / SERVICO E CONSUMO",
      "PAGAMENTOS DE CARTÓRIO",
      "PEÇAS SEMINOVOS",
      "SEMINOVOS - QUITAÇÃO DE USADO/ TC DEVOLUÇÃO",
      "SEMINOVOS - S1/REVISÕES - OUTRAS CONCESSIONÁRIAS",
      "SEMINOVOS - S1/REVISÕES/SERVIÇOS - EMPRESAS DO GRUPO"
    ],
    perguntas: [
      {
        id: "tipo_pessoa",
        label: "Tipo de Pessoa*",
        tipo: "select",
        opcoes: ["Pessoa Física", "Pessoa Jurídica"],
        obrigatorio: true
      },
      {
        id: "compra_avulsa",
        label: "Compra Avulsa?*",
        tipo: "select",
        opcoes: ["Não", "Sim"],
        obrigatorio: true
      },
      {
        id: "possui_usado_troca",
        label: "Possui Usado na Troca?*",
        tipo: "select",
        opcoes: ["Não", "Sim"],
        obrigatorio: true
      }
    ],
    stopAfterFields: [
      "empresa",
      "tipo_documento",
      "tipo_pessoa",
      "compra_avulsa",
      "possui_usado_troca",
      "dados_pagamento",
      "anexos"
    ]
  }
};

const CNPJS_PROPRIOS = ["46245693000183", "08811523000120"];
const CHAVE_CHECKPOINT_FILA = "checkpointFilaLoteV1";
const OCR_API_KEY_PADRAO = "helloworld";

const FORNECEDORES_CONHECIDOS = [
  { termos: ["telefonica brasil", "vivo.com.br", "meuvivo", "vivo"], nome: "TELEFÔNICA BRASIL S.A (VIVO)", cnpj: "02558157013574" },
  { termos: ["energisa"], nome: "ENERGISA PARAÍBA", cnpj: "09095183000140" },
  { termos: ["cagepa"], nome: "CAGEPA - CIA DE ÁGUA E ESGOTOS DA PB", cnpj: "09123654000187" },
  { termos: ["claro s.a", "embratel", "net servicos"], nome: "CLARO S.A", cnpj: "40432544000147" },
  { termos: ["tim s.a", "tim cel"], nome: "TIM S.A", cnpj: "02421421000111" },
  { termos: ["general motors", "chevrolet"], nome: "GENERAL MOTORS DO BRASIL LTDA", cnpj: "59275792000150" }
];

let arquivosCarregados = [];
let arquivoSelecionadoId = null;
let arquivosMarcadosLote = new Set();
let modoAgrupamento = "unico";
let processosFila = [];
let indiceAtual = 0;
let ultimoAtualBg = 0;

let checkpointFila = {
  ativa: false,
  interrompida: false,
  motivoInterrupcao: "",
  proximoIndice: 0,
  total: 0,
  lancados: [],
  pendentes: []
};

function fluxoExigeVencimentoMesmoDia(fluxo, subgrupo, tipoDoc) {
  const combinado = `${fluxo || ""} ${subgrupo || ""} ${tipoDoc || ""}`
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

  return (
    combinado.includes("novos - gestao de pagamentos") ||
    combinado.includes("novos gestao de processos") ||
    combinado.includes("custo vinculados a proposta") ||
    combinado.includes("custos vinculados a propostas")
  );
}

function obterDataHojeBr() {
  const hoje = new Date();
  const dd = String(hoje.getDate()).padStart(2, "0");
  const mm = String(hoje.getMonth() + 1).padStart(2, "0");
  const aaaa = hoje.getFullYear();
  return `${dd}/${mm}/${aaaa}`;
}

function obterPerfilContexto(fluxo, subgrupo) {
  return (
    PERFIS_FLUXO_SUBGRUPO[`${fluxo || ""}|${subgrupo || ""}`] ||
    PERFIS_FLUXO_SUBGRUPO[`${fluxo || ""}|`] || {
      mostrarTipoDoc: false,
      tipoDocPadrao: "",
      tiposDoc: TIPOS_DOCUMENTO_POR_SUBGRUPO[subgrupo] || TIPOS_DOCUMENTO_PORTAL,
      perguntas: [],
      stopAfterFields: ["empresa", "tipo_documento", "dados_pagamento", "anexos"]
    }
  );
}

function addLog(msg) {
  const box = document.getElementById("log");
  if (!box) return;
  const hora = new Date().toLocaleTimeString();
  box.innerHTML += `<div>[${hora}] ${msg}</div>`;
  box.scrollTop = box.scrollHeight;
}

function limparNomeFornecedor(nome) {
  return (nome || "")
    .replace(/^(?:recebemos\s+de|raz[ãa]o\s+social|nome\s+empresarial|emitente|prestador|benefici[áa]rio|cedente|pagador)\s*[:\-]?\s*/i, "")
    .replace(/\b(?:danfe|documento\s+auxiliar(?:\s+da\s+nf-?e)?|da\s+rua|nf-?e|nfs-?e)\b.*$/i, "")
    .replace(/\s+/g, " ")
    .trim();
}

function ehFornecedorInvalido(nome) {
  const limpo = limparNomeFornecedor(nome).toUpperCase();
  if (!limpo || limpo.length < 3) return true;
  if (limpo.includes("SILVEIRA") || limpo.includes("DAO SILVEIRA")) return true;
  if (/^(?:O\s+MESMO|A\s+MESMA|MESMO|NAO\s+INFORMADO|NÃO\s+INFORMADO|CONSUMIDOR)\b/.test(limpo)) return true;
  if (/^(?:RUA|AV\.?|AVENIDA|CNPJ|CPF|PAGAMENTO|BOLETO|NOTA FISCAL)\b/.test(limpo)) return true;
  return false;
}

function normalizarMoedaBr(rawVal) {
  if (!rawVal) return "";
  const limpo = String(rawVal).replace(/[^\d,\.]/g, "").trim();
  if (!limpo) return "";
  if (/^\d{1,3}(?:\.\d{3})*,\d{2}$/.test(limpo) || /^\d+,\d{2}$/.test(limpo)) {
    return limpo;
  }
  if (/^\d{1,3}(?:,\d{3})*\.\d{2}$/.test(limpo)) {
    return limpo.replace(/,/g, "").replace(".", ",");
  }
  if (/^\d+\.\d{2}$/.test(limpo)) {
    return limpo.replace(".", ",");
  }
  const num = parseFloat(limpo.replace(",", "."));
  if (!Number.isNaN(num) && num > 0) {
    return num.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
  return "";
}

function normalizarDataBr(rawData) {
  if (!rawData) return "";
  const m = String(rawData).match(/\b(\d{2})[\/\-](\d{2})[\/\-](\d{4})\b/);
  if (!m) return "";
  return `${m[1]}/${m[2]}/${m[3]}`;
}

function parseDataBrParaDate(dataStr) {
  if (!dataStr) return null;
  const m = String(dataStr).match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (!m) return null;
  const dia = parseInt(m[1], 10);
  const mes = parseInt(m[2], 10) - 1;
  const ano = parseInt(m[3], 10);
  const dt = new Date(Date.UTC(ano, mes, dia));
  if (dt.getUTCFullYear() !== ano || dt.getUTCMonth() !== mes || dt.getUTCDate() !== dia) {
    return null;
  }
  return dt;
}

function adicionarDiasUteisBr(dataBase, diasUteis) {
  const dt = new Date(Date.UTC(dataBase.getUTCFullYear(), dataBase.getUTCMonth(), dataBase.getUTCDate()));
  let adicionados = 0;
  while (adicionados < diasUteis) {
    dt.setUTCDate(dt.getUTCDate() + 1);
    const diaSemana = dt.getUTCDay();
    if (diaSemana !== 0 && diaSemana !== 6) {
      adicionados++;
    }
  }
  const dd = String(dt.getUTCDate()).padStart(2, "0");
  const mm = String(dt.getUTCMonth() + 1).padStart(2, "0");
  const aaaa = dt.getUTCFullYear();
  return `${dd}/${mm}/${aaaa}`;
}

function calcularVencimento48hUteis(dataEmissaoBr = "") {
  const base = parseDataBrParaDate(dataEmissaoBr) || new Date();
  return adicionarDiasUteisBr(base, 2);
}

function derivarMesReferenciaBr(dataRefStr, dataEmissaoStr) {
  const origem = dataRefStr || dataEmissaoStr || "";
  const m = String(origem).match(/\b(\d{2})[\/\-](\d{2})[\/\-](\d{4})\b/);
  if (m) return `${m[2]}/${m[3]}`;
  const m2 = String(origem).match(/\b(\d{2})\/(\d{4})\b/);
  if (m2) return `${m2[1]}/${m2[2]}`;
  const agora = new Date();
  return `${String(agora.getMonth() + 1).padStart(2, "0")}/${agora.getFullYear()}`;
}

function sugerirTipoDocumentoPortal(proc, subgrupo) {
  const perfil = obterPerfilContexto(proc?.fluxo || "", subgrupo);
  if (perfil.tipoDocPadrao) return perfil.tipoDocPadrao;

  if (subgrupo) {
    const matchDireto = (perfil.tiposDoc || []).find(
      (t) =>
        t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase() ===
        subgrupo.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
    );
    if (matchDireto) return matchDireto;
  }

  const especificos = TIPOS_DOCUMENTO_POR_SUBGRUPO[subgrupo];
  const base = `${subgrupo || ""} ${proc?.fluxo || ""} ${proc?.descricao || ""}`
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

  if (Array.isArray(especificos) && especificos.length) {
    if (base.includes("compra")) return especificos.find((x) => x.includes("COMPRAS")) || especificos[0];
    if (base.includes("quitacao") || base.includes("devolucao")) return especificos.find((x) => x.includes("QUITAÇÃO")) || especificos[0];
    return especificos.find((x) => x.includes("CUSTOS SEM VINCULAÇÃO")) || especificos[0];
  }

  if (base.includes("seminovos") && base.includes("compra")) return "COMPRAS AVULSAS DE SEMINOVOS";
  if (base.includes("e-commerce")) return "COMPRAS (E-COMMERCE)";
  if (base.includes("sem nf")) return "CONTAS/DESPESAS/ BOLETOS (SEM NF)";
  if (base.includes("juridica")) return "DESPESAS JURÍDICAS";
  if (base.includes("nfs") || base.includes("servico")) return "NFS DESPESA / SERVICO E CONSUMO";
  if (base.includes("quitacao") || base.includes("devolucao")) return "DEVOLUÇÃO SEM USADO";
  return "CUSTOS SEM VINCULAÇÃO DE PROPOSTA";
}

function resolverTipoPagamentoAutomatico(proc, subgrupo) {
  const escolha = document.getElementById("tipo_pagamento_select")?.value || "AUTO";
  if (escolha !== "AUTO") return escolha;

  const baseTexto = [
    subgrupo || "",
    proc?.fluxo || "",
    proc?.fornecedor || "",
    proc?.descricao || ""
  ]
    .join(" ")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

  if (
    baseTexto.includes("energisa") ||
    baseTexto.includes("cagepa") ||
    baseTexto.includes("telefonica") ||
    baseTexto.includes("vivo") ||
    baseTexto.includes("claro") ||
    baseTexto.includes("tim ") ||
    baseTexto.includes("agua") ||
    baseTexto.includes("energia") ||
    baseTexto.includes("internet") ||
    baseTexto.includes("combustivel")
  ) {
    return "CONSUMO";
  }

  if (
    baseTexto.includes("servico") ||
    baseTexto.includes("nfs") ||
    baseTexto.includes("nfse") ||
    baseTexto.includes("manutencao") ||
    baseTexto.includes("assessoria") ||
    baseTexto.includes("consultoria") ||
    baseTexto.includes("prestadores")
  ) {
    return "SERVIÇO";
  }

  return "DESPESA";
}

function lerValoresPerguntasPreviasAtuais() {
  const mapa = {};
  document.querySelectorAll("#boxPerguntasPrevias [data-prev-id]").forEach((el) => {
    mapa[el.dataset.prevId] = (el.value || "").trim();
  });
  return mapa;
}

function salvarRascunhoSessao() {
  try {
    if (!chrome.storage || !chrome.storage.session) return;
    chrome.storage.session.set({
      rascunhoPainel: {
        arquivosCarregados,
        arquivoSelecionadoId,
        arquivosMarcadosLote: Array.from(arquivosMarcadosLote),
        modoAgrupamento,
        processosFila,
        indiceAtual,
        empresa: document.getElementById("empresa_select")?.value || "",
        fluxo: document.getElementById("fluxo_select")?.value || "",
        subgrupo: document.getElementById("subgrupo_select")?.value || "",
        subgrupoCustom: document.getElementById("subgrupo_custom")?.value || "",
        tipoDocumento: document.getElementById("tipo_documento_select")?.value || "",
        perguntasPrevias: lerValoresPerguntasPreviasAtuais(),
        tipoPagamento: document.getElementById("tipo_pagamento_select")?.value || "AUTO",
        parcelas: document.getElementById("parcelas_input")?.value || "1",
        valorManual: document.getElementById("valor_manual_input")?.value || "",
        rateio: document.getElementById("rateio_select")?.value || "Não",
        rateioDestino: document.getElementById("rateio_destino")?.value || "",
        conta: document.getElementById("conta_input")?.value || "",
        banco: document.getElementById("banco_input")?.value || "",
        chamado: document.getElementById("chamado_input")?.value || "",
        dadosPag: document.getElementById("dados_pag_input")?.value || "",
        autoEnviar: document.getElementById("chkAutoEnviar")?.checked || false
      }
    });
  } catch (_) {}
}

function salvarCheckpointFila(parcial = {}) {
  checkpointFila = { ...checkpointFila, ...parcial };
  try {
    chrome.storage.local.set({ [CHAVE_CHECKPOINT_FILA]: checkpointFila });
  } catch (_) {}
}

function marcarItemComoLancado(item, indiceConcluido) {
  if (!item) return;
  const jaExiste = checkpointFila.lancados.some(
    (l) =>
      (item.id && l.id === item.id) ||
      (l.fluxo === item.fluxo && l.nfe === item.nfe && l.valor === item.valor && l.indiceOriginal === indiceConcluido)
  );
  if (!jaExiste) {
    checkpointFila.lancados.push({
      id: item.id || `idx_${indiceConcluido}`,
      indiceOriginal: indiceConcluido,
      fluxo: item.fluxo || "Sem departamento",
      fornecedor: item.fornecedor || "Nao identificado",
      nfe: item.nfe || "-",
      valor: item.valor || "-",
      horario: new Date().toLocaleTimeString()
    });
  }
  checkpointFila.proximoIndice = Math.max(checkpointFila.proximoIndice, indiceConcluido + 1);
  checkpointFila.interrompida = false;
  checkpointFila.motivoInterrupcao = "";
  salvarCheckpointFila();
  renderizarPainelCheckpoint();
}

function registrarInterrupcaoFila(motivo, indiceExecucao) {
  const detalhe = !navigator.onLine
    ? `Sem internet (${motivo || "conexao caiu"}).`
    : (motivo || "Execucao interrompida no meio do lote.");

  checkpointFila.ativa = false;
  checkpointFila.interrompida = true;
  checkpointFila.motivoInterrupcao = detalhe;
  if (typeof indiceExecucao === "number" && indiceExecucao >= 0) {
    checkpointFila.proximoIndice = indiceExecucao;
  }
  salvarCheckpointFila();
  renderizarPainelCheckpoint();
  addLog(`INTERRUPCAO: ${detalhe}`);
}

function limparCheckpointFila() {
  ultimoAtualBg = 0;
  checkpointFila = {
    ativa: false,
    interrompida: false,
    motivoInterrupcao: "",
    proximoIndice: 0,
    total: 0,
    lancados: [],
    pendentes: []
  };
  try {
    chrome.storage.local.remove([CHAVE_CHECKPOINT_FILA]);
  } catch (_) {}
  renderizarPainelCheckpoint();
}

function renderizarPainelCheckpoint() {
  let box = document.getElementById("boxCheckpointLote");
  const alvo = document.getElementById("cardExecucao") || document.getElementById("log")?.parentElement;
  if (!alvo) return;

  if (!box) {
    box = document.createElement("div");
    box.id = "boxCheckpointLote";
    box.style.cssText =
      "margin-top:8px;padding:8px;border-radius:6px;background:#0f172a;border:1px solid #334155;font-size:11px;color:#e2e8f0";
    alvo.parentNode.insertBefore(box, alvo);
  }

  const qtdLancados = checkpointFila.lancados.length;
  const totalFila = checkpointFila.total || processosFila.length || 0;
  const mostrar =
    qtdLancados > 0 || checkpointFila.interrompida || (checkpointFila.pendentes && checkpointFila.pendentes.length > 0);

  if (!mostrar) {
    box.style.display = "none";
    return;
  }

  box.style.display = "block";
  const lancadosHtml = qtdLancados
    ? checkpointFila.lancados
        .map(
          (l) =>
            `<div style="padding:2px 0;color:#86efac">✓ [${l.horario}] #${(l.indiceOriginal ?? 0) + 1} ${l.fluxo} — ${l.fornecedor} — NF ${l.nfe} (R$ ${l.valor})</div>`
        )
        .join("")
    : `<div style="color:#94a3b8">Nenhum processo concluido ainda.</div>`;

  const alertaHtml = checkpointFila.interrompida
    ? `<div style="margin-bottom:6px;padding:5px 6px;border-radius:4px;background:#7f1d1d;color:#fecaca;border:1px solid #ef4444">
         <strong>Interrompido:</strong> ${checkpointFila.motivoInterrupcao}<br/>
         Parou no processo <strong>${Math.min(checkpointFila.proximoIndice + 1, Math.max(totalFila, 1))}</strong> de <strong>${totalFila}</strong>.
       </div>`
    : "";

  const podeRetomar =
    Array.isArray(checkpointFila.pendentes) &&
    checkpointFila.pendentes.length > 0 &&
    checkpointFila.proximoIndice < checkpointFila.pendentes.length;

  box.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px">
      <strong>Seguranca do Lote (${qtdLancados}/${totalFila} lancados)</strong>
      <button type="button" id="btnLimparCheckpoint" style="background:#1e293b;color:#cbd5e1;border:1px solid #475569;padding:2px 6px;border-radius:4px;cursor:pointer;font-size:10px">
        Zerar
      </button>
    </div>
    ${alertaHtml}
    <div style="max-height:90px;overflow-y:auto;margin-bottom:6px;padding:4px;background:#020617;border-radius:4px">
      ${lancadosHtml}
    </div>
    ${
      podeRetomar
        ? `<button type="button" id="btnRetomarCheckpoint" style="width:100%;background:#0284c7;color:#fff;border:0;padding:6px 8px;border-radius:4px;cursor:pointer;font-weight:600;font-size:11px">
             Retomar do Processo ${checkpointFila.proximoIndice + 1}/${checkpointFila.pendentes.length}
           </button>`
        : ""
    }
  `;

  box.querySelector("#btnLimparCheckpoint")?.addEventListener("click", limparCheckpointFila);
  box.querySelector("#btnRetomarCheckpoint")?.addEventListener("click", async () => {
    if (!navigator.onLine) {
      addLog("Sem internet no momento. Aguarde a conexao voltar para retomar.");
      return;
    }
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (!tab?.id) {
      registrarInterrupcaoFila("Aba do portal nao encontrada para retomar.", checkpointFila.proximoIndice);
      return;
    }
    const idsJaLancados = new Set(checkpointFila.lancados.map((x) => x.id));
    const filaRestante = checkpointFila.pendentes
      .slice(checkpointFila.proximoIndice)
      .filter((item) => !item.id || !idsJaLancados.has(item.id));

    if (!filaRestante.length) {
      checkpointFila.interrompida = false;
      checkpointFila.ativa = false;
      salvarCheckpointFila();
      renderizarPainelCheckpoint();
      addLog("Todos os itens deste lote ja foram lancados.");
      return;
    }

    ultimoAtualBg = 0;
    checkpointFila.ativa = true;
    checkpointFila.interrompida = false;
    salvarCheckpointFila();
    renderizarPainelCheckpoint();

    chrome.runtime.sendMessage(
      {
        acao: "INICIAR_FILA_SEGUNDO_PLANO",
        tabId: tab.id,
        fila: filaRestante,
        indiceBase: checkpointFila.proximoIndice
      },
      (resp) => {
        if (chrome.runtime.lastError) {
          registrarInterrupcaoFila(chrome.runtime.lastError.message, checkpointFila.proximoIndice);
        } else if (resp && resp.ok === false) {
          registrarInterrupcaoFila(resp.erro || "Falha ao retomar fila.", checkpointFila.proximoIndice);
        }
      }
    );
  });
}

window.addEventListener("offline", () => {
  if (checkpointFila.ativa) {
    registrarInterrupcaoFila("Conexao caiu durante o lote.", checkpointFila.proximoIndice);
  }
});

window.addEventListener("online", () => {
  if (checkpointFila.interrompida) {
    addLog("Internet restabelecida. Clique em 'Retomar' para continuar de onde parou.");
  }
});

function decodificarBoletoFebraban(linhaDigitos) {
  const dig = (linhaDigitos || "").replace(/\D/g, "");
  if (dig.length === 47 && !dig.startsWith("8")) {
    const fator = parseInt(dig.slice(33, 37), 10);
    const centavos = parseInt(dig.slice(37, 47), 10);
    let vencimento = "";
    let valor = "";

    if (fator >= 1000) {
      const ms = Date.UTC(2025, 1, 22) + (fator - 1000) * 86400000;
      const dt = new Date(ms);
      const dd = String(dt.getUTCDate()).padStart(2, "0");
      const mm = String(dt.getUTCMonth() + 1).padStart(2, "0");
      const aaaa = dt.getUTCFullYear();
      vencimento = `${dd}/${mm}/${aaaa}`;
    }

    if (centavos > 0) {
      valor = (centavos / 100).toLocaleString("pt-BR", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      });
    }

    return { vencimento, valor };
  }

  if (dig.length === 48 && dig.startsWith("8")) {
    const semDv = dig.slice(0, 11) + dig.slice(12, 23) + dig.slice(24, 35) + dig.slice(36, 47);
    const centavos = parseInt(semDv.slice(4, 15), 10);
    const valor =
      centavos > 0
        ? (centavos / 100).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })
        : "";
    return { vencimento: "", valor };
  }

  return { vencimento: "", valor: "" };
}

function detectarDestinoPorNomeEConteudo(nome, texto, ext) {
  const n = (nome || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const t = (texto || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

  if (
    ext === "xml" ||
    n.includes("nfe") ||
    n.includes("nf-e") ||
    n.includes("danfe") ||
    n.includes("nota") ||
    t.includes("danfe") ||
    t.includes("chave de acesso") ||
    t.includes("nota fiscal eletronica")
  ) {
    return "NFE";
  }
  if (
    n.includes("comprovante") ||
    n.includes("comp") ||
    n.includes("pix") ||
    n.includes("recibo") ||
    t.includes("comprovante de pagamento") ||
    t.includes("autenticacao bancaria")
  ) {
    return "COMPROVANTE DE PAGAMENTO";
  }
  if (
    n.includes("autorizacao") ||
    n.includes("aprovacao") ||
    n.includes("email") ||
    n.includes("e-mail") ||
    t.includes("de acordo") ||
    t.includes("autorizado por")
  ) {
    return "EMAIL DE AUTORIZAÇÃO";
  }
  if (n.includes("orcamento") || n.includes("cotacao") || n.includes("proposta") || t.includes("orcamento")) {
    return "ORÇAMENTO";
  }
  if (
    n.includes("boleto") ||
    n.includes("fatura") ||
    t.includes("linha digitavel") ||
    t.includes("ficha de compensacao") ||
    t.includes("recibo do pagador") ||
    t.includes("beneficiario") ||
    t.includes("total a pagar")
  ) {
    return "BOLETO";
  }
  return "OUTROS";
}

function fileParaBase64(file) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result.split(",")[1]);
    reader.readAsDataURL(file);
  });
}

function prepararImagemParaOcr(dataUrl) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      try {
        const maxDim = 1800;
        const escala = Math.min(1, maxDim / Math.max(img.width || 1, img.height || 1));
        const w = Math.max(1, Math.round(img.width * escala));
        const h = Math.max(1, Math.round(img.height * escala));

        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, w, h);
        ctx.filter = "grayscale(100%) contrast(135%)";
        ctx.drawImage(img, 0, 0, w, h);

        resolve(canvas.toDataURL("image/jpeg", 0.88));
      } catch (_) {
        resolve(dataUrl);
      }
    };
    img.onerror = () => resolve(dataUrl);
    img.src = dataUrl;
  });
}

function obterApiKeyOcr() {
  return new Promise((resolve) => {
    try {
      chrome.storage.local.get(["ocrApiKey"], (res) => {
        const k = (res?.ocrApiKey || "").trim();
        resolve(k || OCR_API_KEY_PADRAO);
      });
    } catch (_) {
      resolve(OCR_API_KEY_PADRAO);
    }
  });
}

async function consultarOcrSpace(dataUrl, engine = "2") {
  const apiKey = await obterApiKeyOcr();
  const formData = new FormData();
  formData.append("apikey", apiKey);
  formData.append("language", "por");
  formData.append("OCREngine", engine);
  formData.append("isOverlayRequired", "false");
  formData.append("scale", "true");
  formData.append("detectOrientation", "true");
  formData.append("base64Image", dataUrl);

  const resp = await fetch("https://api.ocr.space/parse/image", {
    method: "POST",
    body: formData
  });
  const json = await resp.json();
  if (json?.IsErroredOnProcessing) {
    throw new Error((json?.ErrorMessage || ["Erro no OCR"]).join("; "));
  }
  return (json?.ParsedResults || []).map((r) => r.ParsedText || "").join("\n").trim();
}

async function extrairTextoImagemOCR(base64, mime, nomeArquivo) {
  const originalDataUrl = `data:${mime || "image/jpeg"};base64,${base64}`;
  addLog(`Extraindo dados de "${nomeArquivo}" via OCR...`);

  try {
    const otimizadaDataUrl = await prepararImagemParaOcr(originalDataUrl);
    let texto = await consultarOcrSpace(otimizadaDataUrl, "2");
    if (!texto) texto = await consultarOcrSpace(otimizadaDataUrl, "1");
    if (!texto && otimizadaDataUrl !== originalDataUrl) {
      texto = await consultarOcrSpace(originalDataUrl, "2");
    }
    if (texto) {
      addLog(`OCR concluido para "${nomeArquivo}" (${texto.length} caracteres).`);
      return texto;
    }
  } catch (err) {
    addLog(`OCR indisponivel para "${nomeArquivo}" (${err.message}).`);
  }

  addLog(`Sem texto reconhecido em "${nomeArquivo}".`);
  return "";
}

async function extrairTextoPdfNativo(arrayBuffer) {
  const bytes = new Uint8Array(arrayBuffer);
  const raw = new TextDecoder("latin1").decode(bytes);
  let textoAcumulado = "";

  const limparTokensPdf = (bloco) => {
    let out = "";
    const regexStr = /\(([^()\\]*(?:\\.[^()\\]*)*)\)/g;
    let m;
    while ((m = regexStr.exec(bloco)) !== null) {
      out += m[1].replace(/\\([()\\])/g, "$1") + " ";
    }
    const regexHex = /<([0-9A-Fa-f\s]{4,})>/g;
    let mh;
    while ((mh = regexHex.exec(bloco)) !== null) {
      const hex = mh[1].replace(/\s+/g, "");
      if (hex.length % 2 === 0) {
        let s = "";
        for (let i = 0; i < hex.length; i += 2) {
          const code = parseInt(hex.slice(i, i + 2), 16);
          if (code >= 32 && code <= 126) s += String.fromCharCode(code);
        }
        if (s.trim()) out += s + " ";
      }
    }
    return out;
  };

  textoAcumulado += limparTokensPdf(raw);

  if (typeof DecompressionStream !== "undefined") {
    let pos = 0;
    while ((pos = raw.indexOf("stream", pos)) !== -1) {
      let inicio = pos + 6;
      if (raw[inicio] === "\r" && raw[inicio + 1] === "\n") inicio += 2;
      else if (raw[inicio] === "\n") inicio += 1;

      const fim = raw.indexOf("endstream", inicio);
      if (fim === -1) break;

      const slice = bytes.slice(inicio, fim);
      try {
        const ds = new DecompressionStream("deflate");
        const writer = ds.writable.getWriter();
        writer.write(slice);
        writer.close();
        const resp = new Response(ds.readable);
        const decompBuf = await resp.arrayBuffer();
        const decTexto = new TextDecoder("latin1").decode(decompBuf);
        textoAcumulado += "\n" + limparTokensPdf(decTexto);
        const trechosDiretos = decTexto.match(/[A-Za-zÀ-ÿ0-9\/\-\.,:R\$ ]{5,}/g);
        if (trechosDiretos) textoAcumulado += "\n" + trechosDiretos.join(" ");
      } catch (_) {}
      pos = fim + 9;
    }
  }

  return textoAcumulado.replace(/\s+/g, " ").trim();
}

function extrairNumeroNfDoTexto(txtNorm, fileName) {
  const padroes = [
    /(?:n[º°o\.]*|num(?:ero)?)\s*(?:da\s*)?(?:nf-?s?-?e?|nota\s*fiscal(?:\s+de\s+servi[çc]o)?|doc(?:umento)?|fatura|cupom)?\s*[:\-]?\s*0*([0-9]{1,3}(?:[\.,][0-9]{3})+|[0-9]{2,12})/i,
    /(?:nf-?s?-?e?|nota\s*fiscal(?:\s+de\s+servi[çc]o)?)\s*(?:n[º°o\.]*|num(?:ero)?)?\s*[:\-]?\s*0*([0-9]{1,3}(?:[\.,][0-9]{3})+|[0-9]{2,12})/i,
    /\bn[º°o]\s*[:\-]?\s*0*([0-9]{1,3}(?:[\.,][0-9]{3})+|[0-9]{2,10})\b/i
  ];

  for (const re of padroes) {
    const m = txtNorm.match(re);
    if (m && m[1]) {
      const limpo = m[1].replace(/[^\d]/g, "").replace(/^0+/, "");
      if (limpo && limpo.length <= 10) return limpo;
    }
  }

  const chave44 = txtNorm.match(/\b(\d{44})\b/) || txtNorm.match(/(?:\d[\s\.\-]*){44}/);
  if (chave44) {
    const dig44 = chave44[0].replace(/\D/g, "");
    if (dig44.length === 44) {
      const nfChave = dig44.slice(25, 34).replace(/^0+/, "");
      if (nfChave) return nfChave;
    }
  }

  const mNome =
    (fileName || "").match(/(?:nf|nota|doc)[-_#\s]*0*([0-9]{2,10})/i) ||
    (fileName || "").match(/[-_](\d{3,10})[-_.]/);
  if (mNome && mNome[1]) {
    const limpo = mNome[1].replace(/^0+/, "");
    if (limpo) return limpo;
  }

  return "";
}

function preencherCamposPorTextoExtraido(baseInfo, texto, fileName) {
  const txtNorm = (texto || "").replace(/\s+/g, " ").trim();
  const nomeLower = (fileName || "").toLowerCase();
  const txtLower = `${txtNorm} ${nomeLower}`.toLowerCase();

  const conhecido = FORNECEDORES_CONHECIDOS.find((f) => f.termos.some((t) => txtLower.includes(t)));
  if (conhecido) {
    baseInfo.fornecedor = conhecido.nome;
    baseInfo.cnpj_emit = conhecido.cnpj;
  } else if (nomeLower.includes("fatura-detalhada") || txtLower.includes("0463439787")) {
    baseInfo.fornecedor = "TELEFÔNICA BRASIL S.A (VIVO)";
    baseInfo.cnpj_emit = "02558157013574";
  }

  const cnpjsFormatados = txtNorm.match(/\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}/g) || [];
  for (const c of cnpjsFormatados) {
    const limpo = c.replace(/\D/g, "");
    if (!CNPJS_PROPRIOS.includes(limpo)) {
      baseInfo.cnpj_emit = limpo;
      break;
    }
  }

  if (!baseInfo.cnpj_emit) {
    const cnpjsSoltos = txtNorm.match(/\b\d{14}\b/g) || [];
    for (const c of cnpjsSoltos) {
      if (!CNPJS_PROPRIOS.includes(c) && !/^202\d{11}$/.test(c)) {
        baseInfo.cnpj_emit = c;
        break;
      }
    }
  }

  if (!baseInfo.fornecedor) {
    const regexBenef = /(?:benefici[áa]rio|cedente|raz[ãa]o\s*social|emitente|prestador(?:\s+de\s+servi[çc]os)?|fornecedor)\s*[:\-]?\s*([A-ZÀ-Ú0-9\s\.\-&\/]{4,60})/gi;
    let mBenef;
    while ((mBenef = regexBenef.exec(txtNorm)) !== null) {
      const candidato = limparNomeFornecedor(
        mBenef[1].split(/cnpj|cpf|ag[êe]ncia|vencimento|valor|endere[çc]o|munic[íi]pio|inscri[çc][ãa]o/i)[0]
      );
      if (!ehFornecedorInvalido(candidato)) {
        baseInfo.fornecedor = candidato;
        break;
      }
    }
  }

  if (!baseInfo.fornecedor) {
    const regexRazao = /[A-ZÀ-Ú0-9\s\.\-&]{4,55}(?:S\.?A\.?|S\/A|LTDA|EIRELI|ME|EPP)/g;
    let mRazao;
    while ((mRazao = regexRazao.exec(txtNorm)) !== null) {
      const candidato = limparNomeFornecedor(mRazao[0]);
      if (!ehFornecedorInvalido(candidato)) {
        baseInfo.fornecedor = candidato;
        break;
      }
    }
  }

  if (baseInfo.fornecedor) {
    baseInfo.fornecedor = limparNomeFornecedor(baseInfo.fornecedor);
    if (ehFornecedorInvalido(baseInfo.fornecedor)) {
      baseInfo.fornecedor = "";
    }
  }

  const mBarra =
    txtNorm.match(/\d{5}[\.\s]?\d{5}[\s]?\d{5}[\.\s]?\d{6}[\s]?\d{5}[\.\s]?\d{6}[\s]?\d[\s]?\d{14}/) ||
    txtNorm.match(/\b8\d{10,11}[\s\.\-]?\d{11,12}[\s\.\-]?\d{11,12}[\s\.\-]?\d{11,12}\b/);
  if (mBarra) {
    baseInfo.linha_digitavel = mBarra[0].replace(/\D/g, "");
  }

  const decod = decodificarBoletoFebraban(baseInfo.linha_digitavel);

  const mEmissao = txtNorm.match(
    /(?:data\s*(?:de\s*)?emiss[ãa]o|data\s*do\s*documento|emiss[ãa]o|data\s*hora\s*de\s*emiss[ãa]o)\s*[:\-]?\s*(\d{2}[\/\-]\d{2}[\/\-]\d{4})/i
  );
  if (mEmissao) {
    baseInfo.data_emissao = normalizarDataBr(mEmissao[1]);
  }

  const mVenc = txtNorm.match(/venc(?:imento)?\s*[:\-]?\s*(\d{2}[\/\-]\d{2}[\/\-]\d{4})/i);
  if (mVenc) {
    baseInfo.vencimento = normalizarDataBr(mVenc[1]);
    baseInfo.vencimento_auto_48h = false;
  } else if (decod.vencimento) {
    baseInfo.vencimento = decod.vencimento;
    baseInfo.vencimento_auto_48h = false;
  } else {
    const datas = txtNorm.match(/\b\d{2}[\/\-]\d{2}[\/\-]\d{4}\b/g) || [];
    const dataDiferenteEmissao = datas.map(normalizarDataBr).find((d) => d && d !== baseInfo.data_emissao);
    if (dataDiferenteEmissao) {
      baseInfo.vencimento = dataDiferenteEmissao;
      baseInfo.vencimento_auto_48h = false;
    } else {
      baseInfo.vencimento = calcularVencimento48hUteis(baseInfo.data_emissao);
      baseInfo.vencimento_auto_48h = true;
    }
  }

  const mValorDoc = txtNorm.match(
    /(?:valor\s*(?:do\s*documento|cobrado|total|a\s*pagar|liquido|l[íi]quido)|total\s*(?:a\s*pagar|geral|nf|nota)?|\(=\)\s*valor|r\$)[^\d]{0,16}(\d{1,3}(?:[\.,]\d{3})*[\.,]\d{2})/i
  );
  if (mValorDoc && normalizarMoedaBr(mValorDoc[1])) {
    baseInfo.valor = normalizarMoedaBr(mValorDoc[1]);
  } else if (decod.valor) {
    baseInfo.valor = decod.valor;
  } else {
    const valores = txtNorm.match(/\b\d{1,3}(?:[\.,]\d{3})*[\.,]\d{2}\b/g);
    if (valores && valores.length) {
      for (let i = valores.length - 1; i >= 0; i--) {
        const moeda = normalizarMoedaBr(valores[i]);
        if (moeda) {
          baseInfo.valor = moeda;
          break;
        }
      }
    }
  }

  const isFaturaConta = /fatura|conta|vivo|energisa|cagepa/i.test(txtLower);
  const nfExtraida = isFaturaConta ? "" : extrairNumeroNfDoTexto(txtNorm, fileName);
  if (nfExtraida) {
    baseInfo.nfe = nfExtraida;
  } else if (isFaturaConta && !baseInfo.nfe) {
    const mConta = txtNorm.match(/(?:n[º°o]?\s*da\s*conta|conta)\s*[:\-]?\s*(\d{6,12})/i) || nomeLower.match(/[-_](\d{7,12})[-_]/);
    if (mConta && mConta[1]) baseInfo.nfe = mConta[1];
  }

  const mMesRef = txtNorm.match(/m[êe]s\s*(?:de\s*)?refer[êe]ncia\s*[:\-]?\s*(\d{2}\/\d{4})/i);
  baseInfo.mes_referencia = mMesRef ? mMesRef[1] : derivarMesReferenciaBr(baseInfo.data_emissao, baseInfo.vencimento);

  if (baseInfo.fornecedor) {
    baseInfo.descricao = `Pagamento ${baseInfo.fornecedor}${mMesRef ? " - Ref. " + mMesRef[1] : ""}${baseInfo.nfe ? " - Doc " + baseInfo.nfe : ""}`;
  } else if (baseInfo.nfe) {
    baseInfo.descricao = `Pagamento Doc ${baseInfo.nfe}`;
  }
}

async function extrairDadosArquivo(file) {
  const b64 = await fileParaBase64(file);
  const ext = file.name.split(".").pop().toLowerCase();
  const isImg = ["jpg", "jpeg", "png", "webp"].includes(ext);

  const baseInfo = {
    id: crypto.randomUUID(),
    nome: file.name,
    ext,
    mime: file.type || (ext === "xml" ? "text/xml" : isImg ? `image/${ext === "jpg" ? "jpeg" : ext}` : "application/pdf"),
    base64: b64,
    textoBruto: "",
    destino: "OUTROS",
    nfe: "",
    fornecedor: "",
    cnpj_emit: "",
    valor: "",
    vencimento: "",
    vencimento_auto_48h: false,
    data_emissao: "",
    mes_referencia: "",
    linha_digitavel: "",
    descricao: "",
    parcelas: "1"
  };

  if (ext === "xml") {
    const textoXml = await file.text();
    baseInfo.textoBruto = textoXml;
    const doc = new DOMParser().parseFromString(textoXml, "text/xml");
    const getTag = (parent, tag) => {
      if (!parent) return "";
      const el = parent.getElementsByTagName(tag)[0] || parent.getElementsByTagNameNS("*", tag)[0];
      return el ? el.textContent.trim() : "";
    };

    const emit = doc.getElementsByTagName("emit")[0] || doc.getElementsByTagNameNS("*", "emit")[0];
    const dups = doc.getElementsByTagName("dup").length
      ? doc.getElementsByTagName("dup")
      : doc.getElementsByTagNameNS("*", "dup");

    baseInfo.nfe = getTag(doc, "nNF").replace(/^0+/, "");
    baseInfo.fornecedor = limparNomeFornecedor(getTag(emit, "xNome"));
    baseInfo.cnpj_emit = (getTag(emit, "CNPJ") || getTag(emit, "CPF")).replace(/\D/g, "");

    const dhEmi = getTag(doc, "dhEmi") || getTag(doc, "dEmi");
    if (dhEmi && dhEmi.includes("-")) {
      const [a, m, d] = dhEmi.slice(0, 10).split("-");
      baseInfo.data_emissao = `${d}/${m}/${a}`;
    }

    const vNF = getTag(doc, "vNF") || getTag(doc, "vLiq");
    if (vNF) baseInfo.valor = parseFloat(vNF).toFixed(2).replace(".", ",");

    if (dups.length > 0) {
      baseInfo.parcelas = String(dups.length);
      const dVenc = getTag(dups[0], "dVenc");
      if (dVenc && dVenc.includes("-")) {
        const [a, m, d] = dVenc.split("-");
        baseInfo.vencimento = `${d}/${m}/${a}`;
        baseInfo.vencimento_auto_48h = false;
      }
    }

    if (!baseInfo.vencimento) {
      baseInfo.vencimento = calcularVencimento48hUteis(baseInfo.data_emissao);
      baseInfo.vencimento_auto_48h = true;
    }

    baseInfo.mes_referencia = derivarMesReferenciaBr(baseInfo.data_emissao, baseInfo.vencimento);

    const prod = getTag(doc, "xProd");
    baseInfo.descricao = prod ? `Ref. NF ${baseInfo.nfe} - ${prod}` : `Pagamento NF ${baseInfo.nfe}`;
  } else if (ext === "pdf") {
    const buffer = await file.arrayBuffer();
    const textoPdf = await extrairTextoPdfNativo(buffer);
    baseInfo.textoBruto = textoPdf;
    preencherCamposPorTextoExtraido(baseInfo, textoPdf, file.name);
  } else if (isImg) {
    const textoOcr = await extrairTextoImagemOCR(b64, baseInfo.mime, file.name);
    baseInfo.textoBruto = textoOcr;
    preencherCamposPorTextoExtraido(baseInfo, textoOcr, file.name);
  }

  if (!baseInfo.vencimento) {
    baseInfo.vencimento = calcularVencimento48hUteis(baseInfo.data_emissao);
    baseInfo.vencimento_auto_48h = true;
  }
  if (!baseInfo.mes_referencia) {
    baseInfo.mes_referencia = derivarMesReferenciaBr(baseInfo.data_emissao, baseInfo.vencimento);
  }

  baseInfo.destino = detectarDestinoPorNomeEConteudo(file.name, baseInfo.textoBruto, ext);
  return baseInfo;
}

function consolidarGrupo(listaItens, overrides = {}) {
  const proc = {
    id: overrides.id || crypto.randomUUID(),
    fluxo: overrides.fluxo || "",
    subgrupo: overrides.subgrupo || "",
    tipo_documento_portal: overrides.tipo_documento_portal || "",
    perguntas_previas: overrides.perguntas_previas || {},
    stop_after_fields: overrides.stop_after_fields || [],
    nfe: "",
    fornecedor: "",
    cnpj_emit: "",
    valor: "",
    vencimento: "",
    vencimento_auto_48h: false,
    data_emissao: "",
    mes_referencia: "",
    linha_digitavel: "",
    descricao: "",
    parcelas: "1",
    anexos: []
  };

  const ordenados = [...listaItens].sort((a, b) => {
    const peso = { NFE: 1, BOLETO: 2, ORÇAMENTO: 3, "EMAIL DE AUTORIZAÇÃO": 4, "COMPROVANTE DE PAGAMENTO": 5, OUTROS: 6 };
    return (peso[a.destino] || 9) - (peso[b.destino] || 9);
  });

  for (const it of ordenados) {
    const fornecedorLimpo = limparNomeFornecedor(it.fornecedor || "");
    const destinoPrioritario = ["NFE", "BOLETO"].includes(it.destino);
    if (fornecedorLimpo && !ehFornecedorInvalido(fornecedorLimpo) && (!proc.fornecedor || destinoPrioritario)) {
      proc.fornecedor = fornecedorLimpo;
      if (it.cnpj_emit) proc.cnpj_emit = it.cnpj_emit;
    }
    if (it.cnpj_emit && !proc.cnpj_emit) proc.cnpj_emit = it.cnpj_emit;
    if (it.nfe && !proc.nfe) proc.nfe = it.nfe;
    if (it.valor && !proc.valor) proc.valor = it.valor;
    if (it.data_emissao && !proc.data_emissao) proc.data_emissao = it.data_emissao;
    if (it.vencimento && (!proc.vencimento || (proc.vencimento_auto_48h && !it.vencimento_auto_48h))) {
      proc.vencimento = it.vencimento;
      proc.vencimento_auto_48h = Boolean(it.vencimento_auto_48h);
    }
    if (it.mes_referencia && !proc.mes_referencia) proc.mes_referencia = it.mes_referencia;
    if (it.linha_digitavel && !proc.linha_digitavel) proc.linha_digitavel = it.linha_digitavel;
    if (it.descricao && !proc.descricao) proc.descricao = it.descricao;
    if (it.parcelas && it.parcelas !== "1") proc.parcelas = it.parcelas;
    proc.anexos.push({
      id: it.id,
      nome: it.nome,
      mime: it.mime,
      base64: it.base64,
      destino: it.destino
    });
  }

  if (!proc.vencimento) {
    proc.vencimento = calcularVencimento48hUteis(proc.data_emissao);
    proc.vencimento_auto_48h = true;
  }
  if (!proc.mes_referencia) {
    proc.mes_referencia = derivarMesReferenciaBr(proc.data_emissao, proc.vencimento);
  }
  if (!proc.tipo_documento_portal) {
    proc.tipo_documento_portal = sugerirTipoDocumentoPortal(proc, proc.subgrupo);
  }
  if (!proc.stop_after_fields || !proc.stop_after_fields.length) {
    proc.stop_after_fields = obterPerfilContexto(proc.fluxo, proc.subgrupo).stopAfterFields;
  }

  return proc;
}

function obterSubgrupoSelecionado() {
  const subgrupoSel = document.getElementById("subgrupo_select");
  const subgrupoCustomInput = document.getElementById("subgrupo_custom");
  if (!subgrupoSel) return "";
  return subgrupoSel.value === "__OUTRO__"
    ? (subgrupoCustomInput?.value || "").trim()
    : subgrupoSel.value;
}

function obterTipoDocumentoSelecionado(proc, subgrupo) {
  const sel = document.getElementById("tipo_documento_select");
  if (sel && sel.value) return sel.value;
  return proc?.tipo_documento_portal || sugerirTipoDocumentoPortal(proc, subgrupo);
}

function obterValorEfetivo(proc) {
  const manual = (document.getElementById("valor_manual_input")?.value || "").trim();
  return manual || proc?.valor || "";
}

function idsJaEmProcessos() {
  const set = new Set();
  processosFila.forEach((p) => {
    (p.anexos || []).forEach((a) => {
      if (a.id) set.add(a.id);
    });
  });
  return set;
}

function sincronizarDisplayTipoDocumento() {
  const sel = document.getElementById("tipo_documento_select");
  const disp = document.getElementById("tipo_documento_display");
  if (!sel || !disp) return;
  disp.value = sel.value || "";
}

function renderizarPerguntasETipoDocPorContexto(fluxo, subgrupo, valoresSalvos = {}) {
  const perfil = obterPerfilContexto(fluxo, subgrupo);
  const boxTipoDoc = document.getElementById("boxTipoDocumentoPortal");
  const selTipoDoc = document.getElementById("tipo_documento_select");
  const dispTipoDoc = document.getElementById("tipo_documento_display");
  const boxPerguntas = document.getElementById("boxPerguntasPrevias");

  if (selTipoDoc) {
    const lista = perfil.tiposDoc || [];
    selTipoDoc.innerHTML = `<option value="">-- Selecione o Tipo de Documento (${lista.length}) --</option>`;
    const escolhido = valoresSalvos.tipoDocumento || perfil.tipoDocPadrao || "";
    lista.forEach((t) => {
      const opt = document.createElement("option");
      opt.value = t;
      opt.textContent = t;
      if (t === escolhido) opt.selected = true;
      selTipoDoc.appendChild(opt);
    });
    selTipoDoc.style.display = "none";
    sincronizarDisplayTipoDocumento();
  }

  if (boxTipoDoc) {
    const deveMostrar = Boolean(perfil.mostrarTipoDoc && (perfil.tiposDoc || []).length > 0);
    boxTipoDoc.style.display = deveMostrar ? "block" : "none";
    if (!deveMostrar && dispTipoDoc) {
      dispTipoDoc.value = perfil.tipoDocPadrao || "";
    }
  }

  if (boxPerguntas) {
    const anteriores = lerValoresPerguntasPreviasAtuais();
    boxPerguntas.innerHTML = "";
    if (!perfil.perguntas || !perfil.perguntas.length) {
      boxPerguntas.style.display = "none";
      return;
    }

    boxPerguntas.style.display = "block";
    const titulo = document.createElement("div");
    titulo.className = "prev-title";
    titulo.textContent = "Campos Obrigatorios / Selecoes Previas deste Fluxo";
    boxPerguntas.appendChild(titulo);

    perfil.perguntas.forEach((p) => {
      const div = document.createElement("div");
      div.className = "campo";
      const lbl = document.createElement("label");
      lbl.textContent = p.label;
      div.appendChild(lbl);

      let ctrl;
      const valInicial = valoresSalvos[p.id] ?? anteriores[p.id] ?? "";
      if (p.tipo === "select") {
        ctrl = document.createElement("select");
        ctrl.innerHTML =
          `<option value="">-- Selecione --</option>` +
          (p.opcoes || []).map((op) => `<option value="${op}">${op}</option>`).join("");
        if (valInicial) ctrl.value = valInicial;
      } else {
        ctrl = document.createElement("input");
        ctrl.type = "text";
        if (p.placeholder) ctrl.placeholder = p.placeholder;
        if (valInicial) ctrl.value = valInicial;
      }

      ctrl.dataset.prevId = p.id;
      ctrl.dataset.prevLabel = p.label;
      ctrl.dataset.obrigatorio = p.obrigatorio ? "1" : "0";
      const aoAtualizarCampo = () => {
        if (processosFila[indiceAtual]) {
          processosFila[indiceAtual].perguntas_previas = {
            ...(processosFila[indiceAtual].perguntas_previas || {}),
            ...lerValoresPerguntasPreviasAtuais()
          };
        }
        atualizarCardExecucao();
        salvarRascunhoSessao();
      };
      ctrl.addEventListener("change", aoAtualizarCampo);
      ctrl.addEventListener("input", aoAtualizarCampo);

      div.appendChild(ctrl);
      boxPerguntas.appendChild(div);
    });
  }
}

function coletarPerguntasPreviasOuFalhar() {
  const respostas = {};
  const controles = document.querySelectorAll("#boxPerguntasPrevias [data-prev-id]");
  for (const el of controles) {
    const val = (el.value || "").trim();
    if (el.dataset.obrigatorio === "1" && !val) {
      addLog(`Preencha antes de lancar: ${el.dataset.prevLabel}`);
      el.focus();
      return null;
    }
    respostas[el.dataset.prevId] = val;
  }

  const boxTipoDoc = document.getElementById("boxTipoDocumentoPortal");
  const selTipoDoc = document.getElementById("tipo_documento_select");
  if (boxTipoDoc && boxTipoDoc.style.display !== "none" && selTipoDoc && !selTipoDoc.value) {
    addLog("Selecione o Tipo de Documento antes de lancar.");
    document.getElementById("tipo_documento_display")?.click();
    return null;
  }

  return respostas;
}

function atualizarCardExecucao() {
  const cardExec = document.getElementById("cardExecucao");
  if (!processosFila.length) {
    cardExec.style.display = "none";
    return;
  }

  if (indiceAtual >= processosFila.length) indiceAtual = processosFila.length - 1;
  if (indiceAtual < 0) indiceAtual = 0;

  const p = processosFila[indiceAtual];
  const fluxoAtual = p.fluxo || document.getElementById("fluxo_select")?.value || "Nao selecionado";
  const subgrupoAtual = p.subgrupo || obterSubgrupoSelecionado() || "Nao selecionado";
  const tipoDocAtual = obterTipoDocumentoSelecionado({ ...p, fluxo: fluxoAtual, subgrupo: subgrupoAtual }, subgrupoAtual);
  const tipoPagResolvido = resolverTipoPagamentoAutomatico({ ...p, fluxo: fluxoAtual, subgrupo: subgrupoAtual }, subgrupoAtual);
  const valorEfetivo = obterValorEfetivo(p);
  const tagPrazo = p.vencimento_auto_48h ? " (48h uteis)" : "";
  const prevAtuais = { ...(p.perguntas_previas || {}), ...lerValoresPerguntasPreviasAtuais() };

  cardExec.style.display = "block";
  document.getElementById("contador").innerText = `${indiceAtual + 1}/${processosFila.length}`;
  document.getElementById("navProcessos").style.display = processosFila.length > 1 ? "flex" : "none";

  const resumoPrevias = Object.entries(prevAtuais)
    .filter(([, v]) => v)
    .map(([k, v]) => `${k.replace(/_/g, " ")}: <strong>${v}</strong>`)
    .join(" | ");

  const anexosDetalhados = (p.anexos || [])
    .map((a) => `• <strong>${a.destino}</strong>: ${a.nome}`)
    .join("<br/>");

  const resumoProcessosLote = processosFila
    .map(
      (item, idx) =>
        `<div style="margin-top:4px;padding:4px 6px;border-radius:4px;background:${
          idx === indiceAtual ? "rgba(16,185,129,0.16)" : "rgba(255,255,255,0.03)"
        };border:1px solid ${idx === indiceAtual ? "#10b981" : "#334155"}">
          <strong>Proc ${idx + 1}:</strong> ${item.fluxo || fluxoAtual} — <em>${item.fornecedor || "Sem fornecedor"}</em> (${item.anexos.length} arq.)<br/>
          <span style="font-size:11px;opacity:0.9">${item.anexos.map((a) => `${a.destino}:${a.nome}`).join(", ")}</span>
        </div>`
    )
    .join("");

  document.getElementById("resumoProcesso").innerHTML = `
    <strong>Destino (Depto/Fluxo):</strong> ${fluxoAtual}<br/>
    <strong>Subgrupo:</strong> ${subgrupoAtual}<br/>
    <strong>Tipo de Documento:</strong> ${tipoDocAtual}<br/>
    ${resumoPrevias ? `<strong>Selecoes Previas:</strong> ${resumoPrevias}<br/>` : ""}
    <strong>Fornecedor:</strong> ${p.fornecedor || "Nao identificado"}<br/>
    <strong>CNPJ:</strong> ${p.cnpj_emit || "-"} | <strong>NF/Doc:</strong> ${p.nfe || "-"}<br/>
    <strong>Valor*:</strong> R$ ${valorEfetivo || "-"} | <strong>Venc.:</strong> ${prevAtuais.vencimento || p.vencimento || "-"}${tagPrazo}<br/>
    <strong>Tipo Pagamento:</strong> ${tipoPagResolvido || "Nao selecionado"}<br/>
    <strong>Arquivos deste processo (${p.anexos.length}):</strong><br/>
    ${anexosDetalhados || "-"}
    ${processosFila.length > 1 ? `<hr style="border:0;border-top:1px solid #334155;margin:6px 0"/><strong>Ordem de Lancamento (${processosFila.length}):</strong>${resumoProcessosLote}` : ""}
  `;
}

function montarProcessoComMarcados() {
  const fluxoEscolhido = document.getElementById("fluxo_select")?.value || "";
  if (!fluxoEscolhido) {
    addLog("Selecione primeiro o Departamento / Fluxo para montar o processo.");
    document.getElementById("fluxo_select")?.focus();
    return;
  }

  const respostasPrevias = coletarPerguntasPreviasOuFalhar();
  if (!respostasPrevias) return;

  const jaAlocados = idsJaEmProcessos();
  let selecionados = arquivosCarregados.filter((a) => arquivosMarcadosLote.has(a.id) && !jaAlocados.has(a.id));

  if (!selecionados.length && arquivoSelecionadoId && !jaAlocados.has(arquivoSelecionadoId)) {
    const atual = arquivosCarregados.find((a) => a.id === arquivoSelecionadoId);
    if (atual) selecionados = [atual];
  }

  if (!selecionados.length) {
    addLog("Marque os arquivos que pertencem a este departamento.");
    return;
  }

  const subgrupoEscolhido = obterSubgrupoSelecionado();
  const perfil = obterPerfilContexto(fluxoEscolhido, subgrupoEscolhido);
  const novoProc = consolidarGrupo(selecionados, {
    fluxo: fluxoEscolhido,
    subgrupo: subgrupoEscolhido,
    tipo_documento_portal: obterTipoDocumentoSelecionado({ fluxo: fluxoEscolhido }, subgrupoEscolhido),
    perguntas_previas: respostasPrevias,
    stop_after_fields: perfil.stopAfterFields
  });

  processosFila.push(novoProc);
  indiceAtual = processosFila.length - 1;
  arquivosMarcadosLote.clear();
  renderizarTriagem();
  atualizarCardExecucao();
  salvarRascunhoSessao();
  addLog(`Na fila [${processosFila.length}]: ${fluxoEscolhido} — ${novoProc.fornecedor || "Sem fornecedor"} (${selecionados.length} arquivo(s)).`);
}

function autoAgruparLotePorSetorENota() {
  if (!arquivosCarregados.length) return;

  const gruposMap = new Map();
  arquivosCarregados.forEach((arq, idx) => {
    const n = (arq.nome || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    const t = (arq.textoBruto || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    const combinado = `${n} ${t}`;

    let fluxoSugerido = document.getElementById("fluxo_select")?.value || "ADMINISTRAÇÃO - GESTÃO DE PAGAMENTOS";
    if (combinado.includes("seminovos")) {
      fluxoSugerido = "SEMINOVOS - GESTÃO DE PAGAMENTOS";
    } else if (combinado.includes("novos") || combinado.includes("veiculo novo") || combinado.includes("f&i")) {
      fluxoSugerido = "NOVOS - GESTÃO DE PAGAMENTOS";
    } else if (combinado.includes("pecas") || combinado.includes("peças") || combinado.includes("oficina")) {
      fluxoSugerido = "PEÇAS - GESTÃO DE PROCESSOS";
    } else if (combinado.includes("servicos") || combinado.includes("serviços") || combinado.includes("nfse") || combinado.includes("nfs")) {
      fluxoSugerido = "SERVIÇOS - GESTÃO DE PROCESSOS";
    } else if (combinado.includes("administracao") || combinado.includes("administração") || combinado.includes("energisa") || combinado.includes("cagepa") || combinado.includes("vivo")) {
      fluxoSugerido = "ADMINISTRAÇÃO - GESTÃO DE PAGAMENTOS";
    }

    const chaveFornecedor = (arq.cnpj_emit || arq.fornecedor || "").trim().toUpperCase();
    const chave = arq.nfe
      ? `${fluxoSugerido}__NF_${arq.nfe}`
      : chaveFornecedor
        ? `${fluxoSugerido}__FORN_${chaveFornecedor}__${idx}`
        : `${fluxoSugerido}__IDX_${idx}`;

    if (!gruposMap.has(chave)) {
      gruposMap.set(chave, { fluxo: fluxoSugerido, itens: [] });
    }
    gruposMap.get(chave).itens.push(arq);
  });

  processosFila = Array.from(gruposMap.values()).map((g) => consolidarGrupo(g.itens, { fluxo: g.fluxo }));
  indiceAtual = 0;
  arquivosMarcadosLote.clear();
  renderizarTriagem();
  atualizarCardExecucao();
  salvarRascunhoSessao();
  addLog(`Lote dividido automaticamente em ${processosFila.length} processo(s).`);
}

function sincronizarFilaAutomaticamente() {
  const fluxoAtual = document.getElementById("fluxo_select")?.value || "";
  const subgrupoAtual = obterSubgrupoSelecionado();
  const perfil = obterPerfilContexto(fluxoAtual, subgrupoAtual);
  const tipoDocAtual = obterTipoDocumentoSelecionado({ fluxo: fluxoAtual, subgrupo: subgrupoAtual }, subgrupoAtual);
  const prevAtuais = lerValoresPerguntasPreviasAtuais();

  if (!arquivosCarregados.length) {
    processosFila = [];
    atualizarCardExecucao();
    salvarRascunhoSessao();
    return;
  }

  if (modoAgrupamento === "unico") {
    processosFila = [
      consolidarGrupo(arquivosCarregados, {
        fluxo: fluxoAtual,
        subgrupo: subgrupoAtual,
        tipo_documento_portal: tipoDocAtual,
        perguntas_previas: prevAtuais,
        stop_after_fields: perfil.stopAfterFields
      })
    ];
    indiceAtual = 0;
  } else if (processosFila.length > 0) {
    const mapaArq = new Map(arquivosCarregados.map((a) => [a.id, a]));
    processosFila = processosFila
      .map((p, idx) => {
        const itensAtualizados = (p.anexos || [])
          .map((an) => mapaArq.get(an.id))
          .filter(Boolean);
        if (!itensAtualizados.length) return null;

        const ehAtual = idx === indiceAtual;
        const fluxoItem = ehAtual && fluxoAtual ? fluxoAtual : (p.fluxo || fluxoAtual);
        const subgrupoItem = ehAtual && subgrupoAtual ? subgrupoAtual : (p.subgrupo || subgrupoAtual);
        const perfilItem = obterPerfilContexto(fluxoItem, subgrupoItem);

        return consolidarGrupo(itensAtualizados, {
          id: p.id,
          fluxo: fluxoItem,
          subgrupo: subgrupoItem,
          tipo_documento_portal: ehAtual ? tipoDocAtual : (p.tipo_documento_portal || sugerirTipoDocumentoPortal({ ...p, fluxo: fluxoItem, subgrupo: subgrupoItem }, subgrupoItem)),
          perguntas_previas: ehAtual ? { ...(p.perguntas_previas || {}), ...prevAtuais } : (p.perguntas_previas || {}),
          stop_after_fields: perfilItem.stopAfterFields
        });
      })
      .filter(Boolean);
  }

  atualizarCardExecucao();
  salvarRascunhoSessao();
}

function reconstruirFila() {
  sincizarFilaAutomaticamente();
}

function removerArquivoIndividual(id) {
  arquivosCarregados = arquivosCarregados.filter((a) => a.id !== id);
  arquivosMarcadosLote.delete(id);
  if (arquivoSelecionadoId === id) {
    arquivoSelecionadoId = arquivosCarregados.length ? arquivosCarregados[0].id : null;
  }

  renderizarTriagem();
  sincronizarFilaAutomaticamente();
}

function atribuirDestino(idArquivo, novoDestino) {
  const arq = arquivosCarregados.find((a) => a.id === idArquivo);
  if (!arq) return;
  arq.destino = novoDestino;

  renderizarTriagem();
  sincronizarFilaAutomaticamente();
  addLog(`"${arq.nome}" -> ${novoDestino}`);
}

function renderizarTriagem() {
  const qtd = arquivosCarregados.length;
  const jaAlocados = idsJaEmProcessos();
  document.getElementById("lblQtdArquivos").innerText = `${String(qtd).padStart(2, "0")} Arquivo${qtd === 1 ? "" : "s"}`;
  document.getElementById("btnLimparTudo").style.display = qtd > 0 ? "inline" : "none";

  const boxArq = document.getElementById("listaArquivos");
  boxArq.innerHTML = "";

  if (modoAgrupamento === "separado" && qtd > 0) {
    const barraLote = document.createElement("div");
    barraLote.style.cssText = "display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;width:100%";
    barraLote.innerHTML = `
      <button type="button" id="btnCriarProcLote" style="background:#059669;color:#fff;border:0;padding:5px 8px;border-radius:4px;cursor:pointer;font-size:11px;font-weight:600">
        + Criar Processo c/ Selecionados (${arquivosMarcadosLote.size})
      </button>
      <button type="button" id="btnAutoAgruparLote" style="background:#1e293b;color:#e2e8f0;border:1px solid #475569;padding:5px 8px;border-radius:4px;cursor:pointer;font-size:11px">
        Auto-agrupar Lote
      </button>
      <button type="button" id="btnLimparProcessosLote" style="background:#334155;color:#f8fafc;border:0;padding:5px 8px;border-radius:4px;cursor:pointer;font-size:11px">
        Limpar Processos
      </button>
    `;
    boxArq.appendChild(barraLote);

    barraLote.querySelector("#btnCriarProcLote").addEventListener("click", montarProcessoComMarcados);
    barraLote.querySelector("#btnAutoAgruparLote").addEventListener("click", autoAgruparLotePorSetorENota);
    barraLote.querySelector("#btnLimparProcessosLote").addEventListener("click", () => {
      processosFila = [];
      indiceAtual = 0;
      atualizarCardExecucao();
      renderizarTriagem();
      salvarRascunhoSessao();
    });
  }

  arquivosCarregados.forEach((a) => {
    const emProcesso = jaAlocados.has(a.id);
    const marcado = arquivosMarcadosLote.has(a.id);
    const card = document.createElement("div");
    card.className = "arq-card" + (a.id === arquivoSelecionadoId || marcado ? " selecionado" : "");
    card.style.opacity = emProcesso && modoAgrupamento === "separado" ? "0.72" : "1";
    card.draggable = true;
    card.innerHTML = `
      <div class="arq-top">
        <span class="arq-ext">${a.ext.toUpperCase()}</span>
        <button type="button" class="btn-x" title="Remover arquivo">✕</button>
      </div>
      <div class="arq-nome" title="${a.nome}">${a.nome}</div>
      <div class="arq-dest-pill">→ ${a.destino}${emProcesso && modoAgrupamento === "separado" ? " [Na fila]" : ""}</div>
    `;

    card.addEventListener("click", (e) => {
      if (e.target.classList.contains("btn-x")) return;
      arquivoSelecionadoId = a.id;
      if (modoAgrupamento === "separado") {
        if (arquivosMarcadosLote.has(a.id)) arquivosMarcadosLote.delete(a.id);
        else arquivosMarcadosLote.add(a.id);
      }
      renderizarTriagem();
      salvarRascunhoSessao();
    });

    card.addEventListener("dragstart", (e) => {
      e.dataTransfer.setData("text/arquivo-id", a.id);
    });

    card.querySelector(".btn-x").addEventListener("click", () => removerArquivoIndividual(a.id));
    boxArq.appendChild(card);
  });

  const boxDest = document.getElementById("listaDestinos");
  boxDest.innerHTML = "";
  DESTINOS_DOC.forEach((dest) => {
    const vinculados = arquivosCarregados.filter((a) => a.destino === dest);
    const box = document.createElement("div");
    box.className = "dest-box" + (vinculados.length > 0 ? " tem-arq" : "");
    box.innerHTML = `
      <div class="dest-header">
        <span class="dest-nome">${dest}</span>
        <span class="dest-count">${String(vinculados.length).padStart(2, "0")}</span>
      </div>
      <div class="dest-files"></div>
    `;

    const filesContainer = box.querySelector(".dest-files");
    vinculados.forEach((v) => {
      const chip = document.createElement("div");
      chip.className = "dest-chip";
      chip.innerHTML = `<span title="${v.nome}">${v.nome}</span><button type="button" class="btn-x">✕</button>`;
      chip.querySelector(".btn-x").addEventListener("click", (e) => {
        e.stopPropagation();
        removerArquivoIndividual(v.id);
      });
      filesContainer.appendChild(chip);
    });

    box.addEventListener("click", () => {
      if (arquivoSelecionadoId) {
        atribuirDestino(arquivoSelecionadoId, dest);
      }
    });

    box.addEventListener("dragover", (e) => {
      if (e.dataTransfer.types.includes("text/arquivo-id")) {
        e.preventDefault();
        box.classList.add("dragover");
      }
    });
    box.addEventListener("dragleave", () => box.classList.remove("dragover"));
    box.addEventListener("drop", (e) => {
      box.classList.remove("dragover");
      const id = e.dataTransfer.getData("text/arquivo-id");
      if (id) {
        e.preventDefault();
        e.stopPropagation();
        atribuirDestino(id, dest);
      }
    });

    boxDest.appendChild(box);
  });
}

async function adicionarArquivos(files) {
  for (const f of files) {
    const info = await extrairDadosArquivo(f);
    arquivosCarregados.push(info);
    arquivoSelecionadoId = info.id;
    if (modoAgrupamento === "separado") {
      arquivosMarcadosLote.add(info.id);
    }
    if (info.vencimento_auto_48h) {
      addLog(`Prazo padrao de 48h uteis aplicado em "${info.nome}": Venc. ${info.vencimento}.`);
    }
  }
  renderizarTriagem();
  sincronizarFilaAutomaticamente();
}

function sincronizarStatusSegundoPlano(status) {
  const banner = document.getElementById("statusBgBanner");
  const btnParar = document.getElementById("btnParar");
  const logBox = document.getElementById("log");

  if (status && status.rodando) {
    banner.style.display = "block";
    banner.style.background = "#064e3b";
    banner.style.borderColor = "#10b981";
    banner.style.color = "#6ee7b7";
    banner.innerText = `Rodando em segundo plano: Processo ${status.atual} de ${status.total}...`;
    btnParar.style.display = "block";

    if (checkpointFila.ativa && typeof status.atual === "number" && status.atual > ultimoAtualBg) {
      if (ultimoAtualBg > 0) {
        const idxConcluido = checkpointFila.proximoIndice;
        const itemConcluido = checkpointFila.pendentes[idxConcluido];
        if (itemConcluido) marcarItemComoLancado(itemConcluido, idxConcluido);
      }
      ultimoAtualBg = status.atual;
    }
  } else if (status && status.erroSeguranca) {
    banner.style.display = "block";
    banner.style.background = "#7f1d1d";
    banner.style.borderColor = "#ef4444";
    banner.style.color = "#fecaca";
    banner.innerText = status.erroSeguranca;
    btnParar.style.display = "none";
    registrarInterrupcaoFila(status.erroSeguranca, checkpointFila.proximoIndice);
  } else {
    banner.style.display = "none";
    btnParar.style.display = "none";
  }

  if (status && status.concluidoItem && typeof status.indiceConcluido === "number") {
    marcarItemComoLancado(status.concluidoItem, status.indiceConcluido);
  }

  if (status && !status.rodando && !status.erroSeguranca && checkpointFila.ativa) {
    if (ultimoAtualBg > 0 && checkpointFila.proximoIndice < checkpointFila.pendentes.length) {
      const idxFinal = checkpointFila.proximoIndice;
      const itemFinal = checkpointFila.pendentes[idxFinal];
      if (itemFinal) marcarItemComoLancado(itemFinal, idxFinal);
    }
    ultimoAtualBg = 0;
    checkpointFila.ativa = false;
    salvarCheckpointFila();
    renderizarPainelCheckpoint();
  }

  if (status && Array.isArray(status.logs) && status.logs.length) {
    logBox.innerHTML = status.logs.map((l) => `<div>${l}</div>`).join("");
    logBox.scrollTop = logBox.scrollHeight;
  }
}

chrome.storage.onChanged.addListener((changes, area) => {
  if (area === "local" && changes.execucaoStatus) {
    sincronizarStatusSegundoPlano(changes.execucaoStatus.newValue);
  }
  if (area === "local" && changes[CHAVE_CHECKPOINT_FILA]?.newValue) {
    checkpointFila = { ...checkpointFila, ...changes[CHAVE_CHECKPOINT_FILA].newValue };
    renderizarPainelCheckpoint();
  }
});
function fluxoExigeVencimentoMesmoDia(fluxo, subgrupo, tipoDoc) {
  const combinado = `${fluxo || ""} ${subgrupo || ""} ${tipoDoc || ""}`
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

  return (
    combinado.includes("novos - gestao de pagamentos") ||
    combinado.includes("novos gestao de processos") ||
    combinado.includes("custo vinculados a proposta") ||
    combinado.includes("custos vinculados a propostas")
  );
}

function obterDataHojeBr() {
  const hoje = new Date();
  const dd = String(hoje.getDate()).padStart(2, "0");
  const mm = String(hoje.getMonth() + 1).padStart(2, "0");
  const aaaa = hoje.getFullYear();
  return `${dd}/${mm}/${aaaa}`;
}
function iniciarPainel() {
  const fluxoSel = document.getElementById("fluxo_select");
  const subgrupoSel = document.getElementById("subgrupo_select");
  const subgrupoCustomInput = document.getElementById("subgrupo_custom");
  const tipoDocDisplay = document.getElementById("tipo_documento_display");
  const tipoDocSel = document.getElementById("tipo_documento_select");
  const tipoPagSel = document.getElementById("tipo_pagamento_select");
  const valorManualInput = document.getElementById("valor_manual_input");
  const rateioSel = document.getElementById("rateio_select");
  const boxRateioDestino = document.getElementById("boxRateioDestino");

  fluxoSel.innerHTML = `<option value="">-- Selecione o Departamento / Fluxo --</option>`;
  FLUXOS.forEach((f) => {
    const opt = document.createElement("option");
    opt.value = f;
    opt.textContent = f;
    fluxoSel.appendChild(opt);
  });

  tipoDocDisplay?.addEventListener("click", () => {
    if (!tipoDocSel) return;
    const aberto = tipoDocSel.style.display === "block";
    tipoDocSel.style.display = aberto ? "none" : "block";
    if (!aberto) {
      tipoDocSel.size = Math.min(Math.max(tipoDocSel.options.length, 4), 10);
      tipoDocSel.focus();
    }
  });

  tipoDocSel?.addEventListener("change", () => {
    sincronizarDisplayTipoDocumento();
    tipoDocSel.style.display = "none";
    sincronizarFilaAutomaticamente();
  });

  tipoDocSel?.addEventListener("blur", () => {
    setTimeout(() => {
      if (tipoDocSel) tipoDocSel.style.display = "none";
    }, 150);
  });

  function atualizarSubgruposPorFluxo(fluxoEscolhido, subgrupoPreSelecionado = "", valoresSalvos = {}) {
    const lista = SUBGRUPOS_POR_FLUXO[fluxoEscolhido] || TODOS_SUBGRUPOS;
    subgrupoSel.innerHTML = `<option value="">-- Selecione o Subgrupo (${lista.length}) --</option>`;

    lista.forEach((s) => {
      const opt = document.createElement("option");
      opt.value = s;
      opt.textContent = s;
      if (s === subgrupoPreSelecionado) opt.selected = true;
      subgrupoSel.appendChild(opt);
    });

    const optOutro = document.createElement("option");
    optOutro.value = "__OUTRO__";
    optOutro.textContent = "+ Digitar outro subgrupo...";
    subgrupoSel.appendChild(optOutro);

    if (subgrupoPreSelecionado && !lista.includes(subgrupoPreSelecionado)) {
      subgrupoSel.value = "__OUTRO__";
      subgrupoCustomInput.style.display = "block";
      subgrupoCustomInput.value = subgrupoPreSelecionado;
    } else {
      subgrupoCustomInput.style.display = "none";
      subgrupoCustomInput.value = "";
    }

    renderizarPerguntasETipoDocPorContexto(fluxoEscolhido, obterSubgrupoSelecionado(), valoresSalvos);
  }

  subgrupoSel.addEventListener("change", () => {
    if (subgrupoSel.value === "__OUTRO__") {
      subgrupoCustomInput.style.display = "block";
      subgrupoCustomInput.focus();
    } else {
      subgrupoCustomInput.style.display = "none";
    }
    renderizarPerguntasETipoDocPorContexto(fluxoSel.value, obterSubgrupoSelecionado());
    sincronizarFilaAutomaticamente();
  });

  subgrupoCustomInput?.addEventListener("input", () => {
    sincronizarFilaAutomaticamente();
  });

  tipoPagSel.addEventListener("change", () => {
    sincronizarFilaAutomaticamente();
  });

  valorManualInput.addEventListener("input", () => {
    sincronizarFilaAutomaticamente();
  });

  fluxoSel.addEventListener("change", () => {
    atualizarSubgruposPorFluxo(fluxoSel.value);
    sincronizarFilaAutomaticamente();
  });

  rateioSel.addEventListener("change", () => {
    boxRateioDestino.style.display = rateioSel.value === "Sim" ? "block" : "none";
    sincronizarFilaAutomaticamente();
  });

  [
    "empresa_select",
    "subgrupo_custom",
    "tipo_documento_select",
    "parcelas_input",
    "valor_manual_input",
    "rateio_destino",
    "conta_input",
    "banco_input",
    "chamado_input",
    "dados_pag_input",
    "chkAutoEnviar"
  ].forEach((id) => {
    document.getElementById(id)?.addEventListener("change", sincronizarFilaAutomaticamente);
  });

  atualizarSubgruposPorFluxo("");
  renderizarTriagem();
  renderizarPainelCheckpoint();

  chrome.storage.local.get(["configMaquina", "execucaoStatus", CHAVE_CHECKPOINT_FILA], (res) => {
    if (res[CHAVE_CHECKPOINT_FILA]) {
      checkpointFila = { ...checkpointFila, ...res[CHAVE_CHECKPOINT_FILA] };
      if (checkpointFila.ativa) {
        checkpointFila.ativa = false;
        checkpointFila.interrompida = true;
        checkpointFila.motivoInterrupcao =
          checkpointFila.motivoInterrupcao || "Execucao interrompida antes de concluir todos os processos.";
      }
      renderizarPainelCheckpoint();
    }

    const c = res.configMaquina || {};
    if (c.empresa) document.getElementById("empresa_select").value = c.empresa;
    if (c.fluxo) fluxoSel.value = c.fluxo;
    atualizarSubgruposPorFluxo(fluxoSel.value, c.subgrupo || "", { tipoDocumento: c.tipoDocumento || "" });
    if (c.tipoPagamento !== undefined) tipoPagSel.value = c.tipoPagamento;
    if (c.rateio) {
      rateioSel.value = c.rateio;
      boxRateioDestino.style.display = c.rateio === "Sim" ? "block" : "none";
    }
    if (c.rateioDestino) document.getElementById("rateio_destino").value = c.rateioDestino;
    if (c.conta) document.getElementById("conta_input").value = c.conta;
    if (c.banco) document.getElementById("banco_input").value = c.banco;
    if (res.execucaoStatus) sincronizarStatusSegundoPlano(res.execucaoStatus);

    try {
      if (chrome.storage && chrome.storage.session) {
        chrome.storage.session.get(["rascunhoPainel"], (sRes) => {
          const r = sRes?.rascunhoPainel;
          if (!r) return;
          if (r.empresa) document.getElementById("empresa_select").value = r.empresa;
          if (r.fluxo) fluxoSel.value = r.fluxo;
          atualizarSubgruposPorFluxo(
            fluxoSel.value,
            r.subgrupo === "__OUTRO__" ? r.subgrupoCustom : r.subgrupo,
            { ...(r.perguntasPrevias || {}), tipoDocumento: r.tipoDocumento || "" }
          );
          if (r.tipoPagamento !== undefined) tipoPagSel.value = r.tipoPagamento;
          if (r.parcelas) document.getElementById("parcelas_input").value = r.parcelas;
          if (r.valorManual) document.getElementById("valor_manual_input").value = r.valorManual;
          if (r.rateio) {
            rateioSel.value = r.rateio;
            boxRateioDestino.style.display = r.rateio === "Sim" ? "block" : "none";
          }
          if (r.rateioDestino) document.getElementById("rateio_destino").value = r.rateioDestino;
          if (r.conta) document.getElementById("conta_input").value = r.conta;
          if (r.banco) document.getElementById("banco_input").value = r.banco;
          if (r.chamado) document.getElementById("chamado_input").value = r.chamado;
          if (r.dadosPag) document.getElementById("dados_pag_input").value = r.dadosPag;
          if (typeof r.autoEnviar === "boolean") document.getElementById("chkAutoEnviar").checked = r.autoEnviar;

          if (Array.isArray(r.arquivosCarregados) && r.arquivosCarregados.length > 0) {
            arquivosCarregados = r.arquivosCarregados;
            arquivoSelecionadoId = r.arquivoSelecionadoId || arquivosCarregados[0].id;
            arquivosMarcadosLote = new Set(Array.isArray(r.arquivosMarcadosLote) ? r.arquivosMarcadosLote : []);
            modoAgrupamento = r.modoAgrupamento || "unico";
            if (Array.isArray(r.processosFila) && r.processosFila.length > 0) {
              processosFila = r.processosFila;
              indiceAtual = Number.isInteger(r.indiceAtual) ? r.indiceAtual : 0;
            }
            document.getElementById("modoUnico").classList.toggle("ativo", modoAgrupamento === "unico");
            document.getElementById("modoSeparado").classList.toggle("ativo", modoAgrupamento === "separado");
            renderizarTriagem();
            sincronizarFilaAutomaticamente();
          }
        });
      }
    } catch (_) {}
  });

  document.getElementById("btnSalvarPadrao").addEventListener("click", () => {
    const configMaquina = {
      empresa: document.getElementById("empresa_select").value,
      fluxo: fluxoSel.value,
      subgrupo: obterSubgrupoSelecionado(),
      tipoDocumento: tipoDocSel?.value || "",
      tipoPagamento: tipoPagSel.value,
      rateio: rateioSel.value,
      rateioDestino: document.getElementById("rateio_destino").value.trim(),
      conta: document.getElementById("conta_input").value.trim(),
      banco: document.getElementById("banco_input").value.trim()
    };
    chrome.storage.local.set({ configMaquina }, () => addLog("Padrao da maquina salvo."));
  });

  document.getElementById("modoUnico").addEventListener("click", () => {
    modoAgrupamento = "unico";
    arquivosMarcadosLote.clear();
    document.getElementById("modoUnico").classList.add("ativo");
    document.getElementById("modoSeparado").classList.remove("ativo");
    sincronizarFilaAutomaticamente();
    renderizarTriagem();
  });

  document.getElementById("modoSeparado").addEventListener("click", () => {
    modoAgrupamento = "separado";
    processosFila = [];
    indiceAtual = 0;
    document.getElementById("modoSeparado").classList.add("ativo");
    document.getElementById("modoUnico").classList.remove("ativo");
    atualizarCardExecucao();
    renderizarTriagem();
    salvarRascunhoSessao();
  });

  const dropzone = document.getElementById("dropzone");
  const fileInput = document.getElementById("fileInput");
  document.getElementById("btnAddArquivos").addEventListener("click", () => fileInput.click());

  dropzone.addEventListener("dragover", (e) => {
    if (e.dataTransfer.types.includes("Files")) {
      e.preventDefault();
      document.getElementById("btnAddArquivos").classList.add("dragover");
    }
  });
  dropzone.addEventListener("dragleave", () => document.getElementById("btnAddArquivos").classList.remove("dragover"));
  dropzone.addEventListener("drop", async (e) => {
    document.getElementById("btnAddArquivos").classList.remove("dragover");
    if (e.dataTransfer.files && e.dataTransfer.files.length) {
      e.preventDefault();
      await adicionarArquivos(Array.from(e.dataTransfer.files));
    }
  });

  fileInput.addEventListener("change", async (e) => {
    if (e.target.files.length) {
      await adicionarArquivos(Array.from(e.target.files));
      fileInput.value = "";
    }
  });

  document.getElementById("btnOrganizarNome").addEventListener("click", () => {
    arquivosCarregados.forEach((a) => {
      a.destino = detectarDestinoPorNomeEConteudo(a.nome, a.textoBruto, a.ext);
    });
    renderizarTriagem();
    sincronizarFilaAutomaticamente();
    addLog("Arquivos reorganizados automaticamente por nome e conteudo.");
  });

  document.getElementById("btnLimparTudo").addEventListener("click", () => {
    arquivosCarregados = [];
    arquivoSelecionadoId = null;
    arquivosMarcadosLote.clear();
    processosFila = [];
    if (valorManualInput) valorManualInput.value = "";
    renderizarTriagem();
    document.getElementById("cardExecucao").style.display = "none";
    salvarRascunhoSessao();
    addLog("Todos os arquivos removidos.");
  });

  document.getElementById("btnAnt").addEventListener("click", () => {
    if (indiceAtual > 0) { indiceAtual--; atualizarCardExecucao(); salvarRascunhoSessao(); }
  });
  document.getElementById("btnProx").addEventListener("click", () => {
    if (indiceAtual < processosFila.length - 1) { indiceAtual++; atualizarCardExecucao(); salvarRascunhoSessao(); }
  });

  document.getElementById("btnParar").addEventListener("click", async () => {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    chrome.runtime.sendMessage({ acao: "PARAR_FILA_SEGUNDO_PLANO", tabId: tab.id });
    registrarInterrupcaoFila("Parado manualmente pelo usuario.", checkpointFila.proximoIndice);
  });

  document.getElementById("btnLancar").addEventListener("click", async () => {
    sincronizarFilaAutomaticamente();
    if (!processosFila.length) return;

    const respostasPreviasAtuais = coletarPerguntasPreviasOuFalhar();
    if (!respostasPreviasAtuais) return;

    const rateioOpt = rateioSel.value;
    const rateioDest = document.getElementById("rateio_destino").value.trim();
    if (rateioOpt === "Sim" && !rateioDest) {
      addLog("Informe para onde vai o rateio antes de iniciar.");
      document.getElementById("rateio_destino").focus();
      return;
    }

    const subgrupoPadrao = obterSubgrupoSelecionado();
    const valorRateioFinal = rateioOpt === "Sim" ? `Sim - ${rateioDest}` : "Não";
    const dadosPagManual = document.getElementById("dados_pag_input").value.trim();
    const autoEnviar = document.getElementById("chkAutoEnviar").checked;

    const filaCompleta = processosFila.map((p) => {
      const temBoleto = Boolean(p.linha_digitavel) || p.anexos.some((a) => a.destino === "BOLETO");
      const fluxoItem = p.fluxo || fluxoSel.value;
      const subgrupoItem = p.subgrupo || subgrupoPadrao;
      const perfilItem = obterPerfilContexto(fluxoItem, subgrupoItem);
      const prevFinal = { ...respostasPreviasAtuais, ...(p.perguntas_previas || {}) };
      const valorItem = p.valor || obterValorEfetivo(p);
      const tipoDocItem = obterTipoDocumentoSelecionado({ ...p, fluxo: fluxoItem, subgrupo: subgrupoItem }, subgrupoItem);
      const mesmoDia = fluxoExigeVencimentoMesmoDia(fluxoItem, subgrupoItem, tipoDocItem);
      const vencimentoMesmoDiaCalc = mesmoDia ? obterDataHojeBr() : null;
      const vencimentoItem = vencimentoMesmoDiaCalc || prevFinal.vencimento || p.vencimento || calcularVencimento48hUteis(p.data_emissao);
      const mesRefItem = p.mes_referencia || derivarMesReferenciaBr(p.data_emissao, vencimentoItem);

      return {
        ...p,
        empresa: document.getElementById("empresa_select").value,
        fluxo: fluxoItem,
        subgrupo: subgrupoItem,
        tipo_documento_portal: tipoDocItem,
        perguntas_previas: prevFinal,
        stop_after_fields: p.stop_after_fields && p.stop_after_fields.length ? p.stop_after_fields : perfilItem.stopAfterFields,
        tipo_pagamento: resolverTipoPagamentoAutomatico({ ...p, fluxo: fluxoItem, subgrupo: subgrupoItem }, subgrupoItem),
        parcelas: document.getElementById("parcelas_input").value.trim() || p.parcelas || "1",
        valor: valorItem,
        vencimento: vencimentoItem,
        data_recebimento: prevFinal.data_recebimento || p.data_emissao || new Date().toLocaleDateString("pt-BR"),
        linha_digitavel: prevFinal.linha_digitavel || p.linha_digitavel || "",
        rateio: valorRateioFinal,
        conta_contabil: document.getElementById("conta_input").value.trim(),
        banco_pagamento: document.getElementById("banco_input").value.trim(),
        numero_chamado: document.getElementById("chamado_input").value.trim(),
        dados_pagamento: dadosPagManual || (temBoleto ? "Boleto" : "Conforme documento anexo"),
        vencimento_mesmo_dia: mesmoDia,
        auto_enviar: autoEnviar
      };
    });

    ultimoAtualBg = 0;
    salvarCheckpointFila({
      ativa: true,
      interrompida: false,
      motivoInterrupcao: "",
      proximoIndice: 0,
      total: filaCompleta.length,
      lancados: [],
      pendentes: filaCompleta
    });
    renderizarPainelCheckpoint();

    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    chrome.runtime.sendMessage(
      {
        acao: "INICIAR_FILA_SEGUNDO_PLANO",
        tabId: tab.id,
        fila: filaCompleta
      },
      (resp) => {
        if (chrome.runtime.lastError) {
          registrarInterrupcaoFila(chrome.runtime.lastError.message, 0);
        } else if (resp && resp.ok === false) {
          registrarInterrupcaoFila(resp.erro || "Falha ao iniciar fila.", 0);
        }
      }
    );
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", iniciarPainel);
} else {
  iniciarPainel();
}
