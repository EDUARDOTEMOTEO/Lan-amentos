const pdfjsLib = window["pdfjs-dist/build/pdf"] || window.pdfjsLib;
if (pdfjsLib) {
  pdfjsLib.GlobalWorkerOptions.workerSrc = chrome.runtime.getURL("libs/pdf.worker.min.js");
}

const DESTINOS_DOC = [
  "BOLETO",
  "COMPROVANTE DE PAGAMENTO",
  "EMAIL DE AUTORIZAÇÃO",
  "NFE",
  "NFSE",
  "ORÇAMENTO",
  "OUTROS"
];

// Estrutura organizada por departamento e sem fluxos/itens desativados (ex.: "-teste" removido)
const DEPARTAMENTOS_FLUXOS = {
  "ADMINISTRAÇÃO / FINANCEIRO / TI": [
    "ADM - ASSESSORIA E CONSULTORIA",
    "ADM - CONTRATOS (1ª CONTRATAÇÃO E RENOVAÇÃO)",
    "ADMINISTRAÇÃO - GESTÃO DE PAGAMENTOS",
    "ADMINISTRAÇÃO - LICENÇAS/ALVARÁS/CERTIFICADOS",
    "CONTABILIDADE - GESTÃO DE PAGAMENTOS",
    "FINANCEIRO - ASSESSORIA E CONSULTORIA",
    "TI - ASSESSORIA E CONSULTORIA",
    "RESSARCIMENTO DE DESPESAS",
    "PRESTAÇÃO DE CONTAS - VALE"
  ],
  "VEÍCULOS NOVOS / VENDAS / F&I": [
    "NOVOS - ENTRADA DE NOVOS NO ESTOQUE",
    "NOVOS - GESTÃO DE PAGAMENTOS",
    "PAGAMENTO TAXAS EMPLACAMENTO",
    "PAGAMENTO VEICULOS NOVOS",
    "CONFERÊNCIA DE CRÉDITO FUTURO",
    "COMISSIONAMENTO E PREMIAÇÕES - GERENTE DE NOVOS",
    "COMISSIONAMENTO E PREMIAÇÕES - GERENTE DE VD",
    "COMISSIONAMENTO E PREMIAÇÕES - HEAD DE F&I",
    "HEAD F&I - ASSESSORIA E CONSULTORIA",
    "VD - GESTÃO DE PAGAMENTOS",
    "VENDA EXTERNA VD - ASSESSORIA E CONSULTORIA",
    "JETOUR VD - VENDA DE VEÍCULOS"
  ],
  "SEMINOVOS / ESTOQUE": [
    "SEMINOVOS - GESTÃO DE PAGAMENTOS",
    "ENTRADA DE VEÍCULOS USADOS NO ESTOQUE",
    "SEMINOVOS - VENDA DE VEÍCULOS",
    "SEMINOVOS - CADASTRO F&I",
    "SEMINOVOS - CANCELAMENTO DE NF",
    "SEMINOVOS - TROCA DE FORMA DE PAGAMENTO"
  ],
  "PEÇAS / ACESSÓRIOS / SERVIÇOS": [
    "PEÇAS - GESTÃO DE PROCESSOS",
    "PEÇAS - ASSESSORIA E CONSULTORIA",
    "ACESSÓRIOS - GESTÃO DE PROCESSOS",
    "SERVIÇOS - GESTÃO DE PROCESSOS",
    "FUNILARIA - ENVIO DE CRÉDITO PENDENTE"
  ],
  "LOCADORA / IMOBILIÁRIA / OUTROS": [
    "LOCADORA - GESTÃO DE PAGAMENTOS",
    "LOCADORA - CAIXA",
    "LOCADORA - FLUXO DE CAIXA",
    "LOCADORA - CONTRATOS DE LOCAÇÃO",
    "LOCADORA - RENOVAÇÃO DE CONTRATOS DE LOCAÇÃO",
    "LOCADORA - REVISÃO/MANUTENÇÃO DE FROTA",
    "LOCADORA - VENDA DE VEÍCULOS",
    "IMOBILIÁRIA - CONTRATOS DE VENDA",
    "IMOBILIÁRIA - GESTÃO DE PAGAMENTOS",
    "COBRANÇA - GESTÃO DE PROCESSOS",
    "CORRETORA SEGUROS - GESTÃO DE PAGAMENTOS",
    "EMPRESAS SERVIÇOS - GESTÃO DE PAGAMENTOS"
  ]
};

const FLUXOS = Object.values(DEPARTAMENTOS_FLUXOS).flat();

// Subgrupos estritamente isolados por fluxo.
// Arrays vazios ([]) indicam fluxos diretos no portal (sem etapa intermediaria de Subgrupo/Iniciar).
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
  "ENTRADA DE VEÍCULOS USADOS NO ESTOQUE": [],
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
  ],
  "PEÇAS - GESTÃO DE PROCESSOS": [
      "ANOMALIA",
      "AVARIA",
      "COMPRAS (E-COMMERCE)",
      "CONHECIMENTO DE FRETE",
      "CONJUNTO SEM DÉBITO",
      "CONTAS/DESPESAS/ BOLETOS (SEM NF)",
      "DESPESAS JURÍDICAS",
      "EMPRESAS DO GRUPO",
      "EXTRAVIO",
      "FORNECEDORES DIVERSOS",
      "GARANTIA DE BALCÃO",
      "NFS DESPESA / SERVICO E CONSUMO",
      "PAGAMENTO COMPLEMENTO FISCAL (COMPRA)",
      "PAGAMENTO COMPLEMENTO FISCAL (VENDA)",
      "PAGAMENTO DE CONHECIMENTO DE FRETE",
      "PAGAMENTO DIFAL",
      "PAGAMENTO GNRE",
      "PAGAMENTO RETENÇÃO FISCAL",
      "PEÇAS - CANCELAMENTO DE VENDA (DIA SEGUINTE ATÉ 24 HRS)",
      "PEÇAS - CANCELAMENTO DE VENDA (MESMO DIA ATÉ 24 HRS)",
      "PEÇAS - COMPRA (PEÇA FORA)(APÓS 30 DIAS)",
      "PEÇAS - DEVOLUÇÃO DE COMPRA",
      "PEÇAS - DEVOLUÇÃO DE VENDA (ATÉ 30 DIAS)",
      "PEÇAS - DEVOLUÇÃO DE VENDA (PEÇA FORA)(ATÉ 30 DIAS)",
      "PEÇAS - SERVIÇOS ENTRE EMPRESAS DO GRUPO",
      "PECAS DE FABRICAS",
      "REMESSA",
      "REMESSA BONIFICADA",
      "REMESSA DE GARANTIA",
      "SCRAP",
      "SOLICITAÇÃO DE CRÉDITO/AUMENTO (+50K)",
      "SOLICITAÇÃO DE CRÉDITO/AUMENTO (ATÉ 50K)"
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
  ],
  "COBRANÇA - GESTÃO DE PROCESSOS": []
};

const TIPOS_DOCUMENTO_ADM_GERAL = [
  "NOTA FISCAL DE SERVIÇO (NFS-E)",
  "NOTA FISCAL (NF-E)",
  "NFSE",
  "BOLETO / FATURA",
  "CONTRATO",
  "RECIBO / COMPROVANTE",
  "ORÇAMENTO",
  "OUTROS"
];

// Tipos de documento exclusivos do fluxo COBRANÇA - GESTÃO DE PROCESSOS no Via Nuvem
const TIPOS_DOCUMENTO_COBRANCA = [
  "ACERTO DE CONTAS",
  "AUTORIZAÇÃO DE DESCONTO",
  "PAGAMENTO DE DEVOLUÇÃO",
  "SOLICITAÇÃO DE CRÉDITO/AUMENTO (+50K)",
  "SOLICITAÇÃO DE CRÉDITO/AUMENTO (ATÉ 50K)"
];

const REGRAS_DOCUMENTO_COBRANCA = {
  "ACERTO DE CONTAS": { aprovadores: 4, maxAnexos: 5 },
  "AUTORIZAÇÃO DE DESCONTO": { aprovadores: 2, maxAnexos: 3 },
  "PAGAMENTO DE DEVOLUÇÃO": { aprovadores: 4, maxAnexos: 4 },
  "SOLICITAÇÃO DE CRÉDITO/AUMENTO (+50K)": { aprovadores: 3, maxAnexos: 5 },
  "SOLICITAÇÃO DE CRÉDITO/AUMENTO (ATÉ 50K)": { aprovadores: 3, maxAnexos: 5 }
};

const TIPOS_DOCUMENTO_POR_SUBGRUPO = {
  "PAGAMENTO DE MANUTENÇÃO (+ DE 5K)": TIPOS_DOCUMENTO_ADM_GERAL,
  "PAGAMENTO DE MANUTENÇÃO (ATÉ 5K)": TIPOS_DOCUMENTO_ADM_GERAL,
  "PAGAMENTOS DE CONTRATOS E PRESTADORES DE SERVIÇO": TIPOS_DOCUMENTO_ADM_GERAL
};

// Perguntas obrigatorias ao usuario = decisoes/dados que nao estao nos anexos
const PERFIS_FLUXO_SUBGRUPO = {
  "COBRANÇA - GESTÃO DE PROCESSOS|": {
    mostrarTipoDoc: true,
    exigeTipoPagamento: false,
    ocultarParcelasEVencimento: true,
    tipoDocPadrao: "",
    tiposDoc: TIPOS_DOCUMENTO_COBRANCA,
    regrasPorTipoDoc: REGRAS_DOCUMENTO_COBRANCA,
    perguntas: [
      {
        id: "empresas_acerto",
        label: "Identificação de Empresas do Acerto*",
        tipo: "text",
        placeholder: "Informe as empresas envolvidas no acerto/processo",
        obrigatorio: true
      }
    ],
    stopAfterFields: ["empresa", "tipo_documento", "cpf_cnpj", "empresas_acerto", "valor", "anexos"]
  },
  "ADMINISTRAÇÃO - GESTÃO DE PAGAMENTOS|": {
    mostrarTipoDoc: true,
    exigeTipoPagamento: false,
    tipoDocPadrao: "",
    tiposDoc: TIPOS_DOCUMENTO_ADM_GERAL,
    perguntas: [],
    stopAfterFields: ["empresa", "tipo_documento", "dados_pagamento", "anexos"]
  },
  "ADMINISTRAÇÃO - GESTÃO DE PAGAMENTOS|CONTAS/DESPESAS VARIÁVEIS E/OU RATEADAS": {
    mostrarTipoDoc: true,
    exigeTipoPagamento: true,
    tipoDocPadrao: "",
    tiposDoc: TIPOS_DOCUMENTO_ADM_GERAL,
    perguntas: [],
    stopAfterFields: ["empresa", "tipo_documento", "dados_pagamento", "anexos"]
  },
  "ADMINISTRAÇÃO - GESTÃO DE PAGAMENTOS|DESPESAS DIVERSAS E DE DIRETORIA (SEM NF)": {
    mostrarTipoDoc: true,
    exigeTipoPagamento: true,
    tipoDocPadrao: "",
    tiposDoc: TIPOS_DOCUMENTO_ADM_GERAL,
    perguntas: [],
    stopAfterFields: ["empresa", "tipo_documento", "dados_pagamento", "anexos"]
  },
  "CONTABILIDADE - GESTÃO DE PAGAMENTOS|": {
    mostrarTipoDoc: true,
    exigeTipoPagamento: false,
    tipoDocPadrao: "",
    tiposDoc: TIPOS_DOCUMENTO_ADM_GERAL,
    perguntas: [],
    stopAfterFields: ["empresa", "tipo_documento", "dados_pagamento", "anexos"]
  },
  "CONTABILIDADE - GESTÃO DE PAGAMENTOS|CONTAS/DESPESAS VARIÁVEIS E/OU RATEADAS": {
    mostrarTipoDoc: true,
    exigeTipoPagamento: true,
    tipoDocPadrao: "",
    tiposDoc: TIPOS_DOCUMENTO_ADM_GERAL,
    perguntas: [],
    stopAfterFields: ["empresa", "tipo_documento", "dados_pagamento", "anexos"]
  },
  "PEÇAS - GESTÃO DE PROCESSOS|": {
    mostrarTipoDoc: true,
    exigeTipoPagamento: false,
    tipoDocPadrao: "",
    tiposDoc: TIPOS_DOCUMENTO_ADM_GERAL,
    perguntas: [],
    stopAfterFields: ["empresa", "tipo_documento", "dados_pagamento", "anexos"]
  },
  "SERVIÇOS - GESTÃO DE PROCESSOS|": {
    mostrarTipoDoc: true,
    exigeTipoPagamento: false,
    tipoDocPadrao: "",
    tiposDoc: TIPOS_DOCUMENTO_ADM_GERAL,
    perguntas: [],
    stopAfterFields: ["empresa", "tipo_documento", "dados_pagamento", "anexos"]
  },
  "TI - ASSESSORIA E CONSULTORIA|": {
    mostrarTipoDoc: true,
    exigeTipoPagamento: false,
    tipoDocPadrao: "",
    tiposDoc: TIPOS_DOCUMENTO_ADM_GERAL,
    perguntas: [],
    stopAfterFields: ["empresa", "tipo_documento", "dados_pagamento", "anexos"]
  },
  "NOVOS - ENTRADA DE NOVOS NO ESTOQUE|": {
    mostrarTipoDoc: false,
    exigeTipoPagamento: false,
    tipoDocPadrao: "NFE DE ENTRADA DE NOVOS NO ESTOQUE",
    tiposDoc: ["NFE DE ENTRADA DE NOVOS NO ESTOQUE"],
    perguntas: [
      { id: "data_recebimento", label: "Data de recebimento*", tipo: "text", placeholder: "dd/mm/aaaa", obrigatorio: true }
    ],
    stopAfterFields: ["empresa", "tipo_documento", "data_recebimento", "nfe_entrada", "anexos"]
  },
  "NOVOS - GESTÃO DE PAGAMENTOS|": {
    mostrarTipoDoc: true,
    exigeTipoPagamento: false,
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
      "NOVOS - V3/REVISÕES - OUTRAS CONCESSIONÁRIAS",
      "NOVOS - V3/REVISÕES/SERVIÇOS - EMPRESAS DO GRUPO"
    ],
    perguntas: [],
    stopAfterFields: ["empresa", "tipo_documento", "dados_pagamento", "anexos"]
  },
  "PAGAMENTO TAXAS EMPLACAMENTO|": {
    mostrarTipoDoc: true,
    exigeTipoPagamento: false,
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
    exigeTipoPagamento: false,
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
  },
  "ENTRADA DE VEÍCULOS USADOS NO ESTOQUE|": {
    mostrarTipoDoc: false,
    exigeTipoPagamento: false,
    tipoDocPadrao: "",
    tiposDoc: [],
    perguntas: [
      { id: "vendedor", label: "Vendedor*", tipo: "text", placeholder: "Nome do vendedor responsavel", obrigatorio: true },
      { id: "possui_usado_troca", label: "Possui Usado na Troca?*", tipo: "select", opcoes: ["Não", "Sim"], obrigatorio: true }
    ],
    stopAfterFields: ["empresa", "vendedor", "possui_usado_troca", "anexos"]
  }
};

const CNPJS_PROPRIOS = ["46245693000183", "08811523000120"];
const CHAVE_CHECKPOINT_FILA = "checkpointFilaLoteV1";
const CHAVE_CACHE_FORNECEDORES = "cacheFornecedoresCnpjV1";
const CHAVE_OCR_API_KEY = "ocrApiKey";
const OCR_API_KEY_PADRAO = "helloworld";
const MAX_BASE64_OCR_BYTES = 900000;

const FORNECEDORES_CONHECIDOS = [
  { termos: ["telefonica brasil", "vivo.com.br", "meuvivo", "vivo"], nome: "TELEFÔNICA BRASIL S.A (VIVO)", cnpj: "02558157013574" },
  { termos: ["energisa"], nome: "ENERGISA PARAÍBA", cnpj: "09095183000140" },
  { termos: ["cagepa"], nome: "CAGEPA - CIA DE ÁGUA E ESGOTOS DA PB", cnpj: "09123654000187" },
  { termos: ["claro s.a", "embratel", "net servicos"], nome: "CLARO S.A", cnpj: "40432544000147" },
  { termos: ["tim s.a", "tim cel"], nome: "TIM S.A", cnpj: "02421421000111" },
  { termos: ["general motors", "59.275.792", "59275792"], nome: "GENERAL MOTORS DO BRASIL LTDA", cnpj: "59275792000150" }
];

let arquivosCarregados = [];
let arquivoSelecionadoId = null;
let arquivosMarcadosLote = new Set();
let modoAgrupamento = "unico";
let processosFila = [];
let indiceAtual = 0;
let ultimoAtualBg = 0;
let cacheFornecedoresLocal = {};
let ocrApiKeyAtual = OCR_API_KEY_PADRAO;
let configMaquinaAtual = {};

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
      mostrarTipoDoc: true,
      exigeTipoPagamento: false,
      ocultarParcelasEVencimento: false,
      tipoDocPadrao: "",
      tiposDoc: TIPOS_DOCUMENTO_POR_SUBGRUPO[subgrupo] || TIPOS_DOCUMENTO_ADM_GERAL,
      perguntas: [],
      stopAfterFields: ["empresa", "tipo_documento", "dados_pagamento", "anexos"]
    }
  );
}

function processoExigeTipoPagamento(fluxo, subgrupo, tipoDoc) {
  const perfil = obterPerfilContexto(fluxo, subgrupo);
  if (typeof perfil.exigeTipoPagamento === "boolean") {
    return perfil.exigeTipoPagamento;
  }
  const combinado = `${fluxo || ""} ${subgrupo || ""} ${tipoDoc || ""}`
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

  return (
    combinado.includes("contas/despesas variaveis") ||
    combinado.includes("contas/despesas/ boletos (sem nf)") ||
    combinado.includes("despesas diversas e de diretoria (sem nf)")
  );
}

function atualizarVisibilidadeTipoPagamento(fluxo, subgrupo, tipoDoc) {
  const sel = document.getElementById("tipo_pagamento_select");
  if (!sel) return;
  const mostrar = processoExigeTipoPagamento(fluxo, subgrupo, tipoDoc);

  const container = sel.closest(".campo, .form-group");
  if (container && !container.querySelector("#fluxo_select, #subgrupo_select, #empresa_select")) {
    container.style.display = mostrar ? "" : "none";
    return;
  }

  sel.style.display = mostrar ? "" : "none";
  const lbl =
    document.querySelector(`label[for="${sel.id}"]`) ||
    (sel.previousElementSibling && sel.previousElementSibling.tagName === "LABEL" ? sel.previousElementSibling : null);
  if (lbl) {
    lbl.style.display = mostrar ? "" : "none";
  }
}

function addLog(msg) {
  const box = document.getElementById("log");
  if (!box) return;
  const hora = new Date().toLocaleTimeString();
  box.innerHTML += `<div>[${hora}] ${msg}</div>`;
  box.scrollTop = box.scrollHeight;
}

function dormir(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function limparNomeFornecedor(nome) {
  return (nome || "")
    .replace(
      /^(?:recebemos\s+de|raz[ãa]o\s+social|nome\s*\/\s*nome\s+empresarial|nome\s*\/\s*raz[ãa]o\s+social|nome\s+empresarial|emitente(?:\s+da\s+nfs-?e)?|prestador(?:\s+de\s+servi[çc]os)?|benefici[áa]rio(?:\s+final)?|cedente|pagador)\s*[:\-]?\s*/i,
      ""
    )
    .replace(/\b(?:danfe|danfse|documento\s+auxiliar(?:\s+da\s+nf-?e)?|da\s+rua|nf-?e|nfs-?e)\b.*$/i, "")
    .replace(
      /\b(?:data\s*(?:do\s*)?(?:documento|doc\.?|emiss[ãa]o|processamento|vencimento)|nr\.?\s*(?:do\s*)?(?:documento|doc\.?)|n[º°o\.]\s*(?:do\s*)?(?:documento|doc\.?)|esp[ée]cie\s*(?:doc\.?|documento)?|aceite|nosso\s*n[º°oúu]|carteira|pagador|sacado|avalista|c[óo]digo\s*(?:do\s*)?benefici[áa]rio|cpf\s*\/\s*cnpj|cnpj\s*\/\s*cpf|cnpj|cpf|nif|inscri[çc][ãa]o\s*(?:estadual|municipal)|nome\s*fantasia|endere[çc]o|munic[íi]pio|telefone|e-?mail|cep|bairro|chave\s*de\s*acesso|protocolo|natureza\s*da\s*opera[çc][ãa]o|discrimina[çc][ãa]o|descri[çc][ãa]o\s*dos\s*servi[çc]os)\b.*$/i,
      ""
    )
    .replace(/\s+\d{2}\.\d{3}\.\d{3}[\/\-]?\d{0,4}.*$/, "")
    .replace(/[\s:\-\.,;\/]+$/, "")
    .replace(/\s+/g, " ")
    .trim();
}

function ehFornecedorInvalido(nome) {
  const limpo = limparNomeFornecedor(nome).toUpperCase();
  if (!limpo || limpo.length < 3) return true;
  if (limpo.includes("SILVEIRA") || limpo.includes("DAO SILVEIRA")) return true;
  if (/^(?:O\s+MESMO|A\s+MESMA|MESMO|NAO\s+INFORMADO|NÃO\s+INFORMADO|CONSUMIDOR|TOMADOR|PRESTADOR|EMITENTE|BENEFICIARIO|BENEFICIÁRIO)\b/.test(limpo)) return true;
  if (/^(?:RUA|AV\.?|AVENIDA|CNPJ|CPF|NIF|PAGAMENTO|BOLETO|NOTA FISCAL|DATA\s+DOCUMENTO|NR\.?\s*DO\s*DOCUMENTO|INSCRICAO|INSCRIÇÃO|MUNICIPIO|MUNICÍPIO)\b/.test(limpo)) return true;
  if (/^\d+$/.test(limpo.replace(/[\s\.\-\/]/g, ""))) return true;
  return false;
}

function validarDigitosCnpj(cnpjLimpo) {
  const c = String(cnpjLimpo || "").replace(/\D/g, "");
  if (c.length !== 14 || /^(\d)\1{13}$/.test(c)) return false;

  const calc = (base, pesos) => {
    let soma = 0;
    for (let i = 0; i < pesos.length; i++) soma += parseInt(base[i], 10) * pesos[i];
    const resto = soma % 11;
    return resto < 2 ? 0 : 11 - resto;
  };

  const d1 = calc(c.slice(0, 12), [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]);
  const d2 = calc(c.slice(0, 12) + d1, [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]);
  return parseInt(c[12], 10) === d1 && parseInt(c[13], 10) === d2;
}

function salvarFornecedorNoCache(cnpj, nome) {
  const c = String(cnpj || "").replace(/\D/g, "");
  const n = limparNomeFornecedor(nome);
  if (!c || c.length !== 14 || ehFornecedorInvalido(n)) return;
  cacheFornecedoresLocal[c] = n;
  try {
    chrome.storage.local.set({ [CHAVE_CACHE_FORNECEDORES]: cacheFornecedoresLocal });
  } catch (_) {}
}
const FORNECEDORES_FIXOS = {
  "08811523000120": "DAO SILVEIRA MOTORS LTDA",
  "59275792008991": "GENERAL MOTORS DO BRASIL LTDA",
  "59275792000150": "GENERAL MOTORS DO BRASIL LTDA"
};

function obterCnpjEmpresaAtiva() {
  const textoEmpresa = document.getElementById("empresa_select")?.selectedOptions?.[0]?.textContent || "";
  const m = textoEmpresa.match(/(\d{14})/);
  return m ? m[1] : "46245693000183";
}

async function consultarRazaoSocialPorCnpj(cnpj) {
  const c = String(cnpj || "").replace(/\D/g, "");
  const cnpjFilialAtiva = obterCnpjEmpresaAtiva();
  if (!validarDigitosCnpj(c) || c === cnpjFilialAtiva) return "";

  if (FORNECEDORES_FIXOS[c]) {
    return FORNECEDORES_FIXOS[c];
  }

  if (cacheFornecedoresLocal[c] && !ehFornecedorInvalido(cacheFornecedoresLocal[c])) {
    return cacheFornecedoresLocal[c];
  }

  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 5000);
    const resp = await fetch(`https://brasilapi.com.br/api/cnpj/v1/${c}`, { signal: ctrl.signal });
    clearTimeout(timer);
    if (resp.ok) {
      const json = await resp.json();
      const razao = limparNomeFornecedor(json?.razao_social || json?.nome_fantasia || "");
      if (!ehFornecedorInvalido(razao)) {
        salvarFornecedorNoCache(c, razao);
        addLog(`CNPJ ${c} identificado: ${razao}`);
        return razao;
      }
    }
  } catch (_) {}

  try {
    const ctrl2 = new AbortController();
    const timer2 = setTimeout(() => ctrl2.abort(), 5000);
    const resp2 = await fetch(`https://publica.cnpj.ws/cnpj/${c}`, { signal: ctrl2.signal });
    clearTimeout(timer2);
    if (resp2.ok) {
      const json2 = await resp2.json();
      const razao2 = limparNomeFornecedor(json2?.razao_social || "");
      if (!ehFornecedorInvalido(razao2)) {
        salvarFornecedorNoCache(c, razao2);
        addLog(`CNPJ ${c} identificado: ${razao2}`);
        return razao2;
      }
    }
  } catch (_) {}

  return "";
}

function moedaBrParaNumero(valStr) {
  if (!valStr) return 0;
  const limpo = String(valStr).replace(/[^\d,\.]/g, "").trim();
  if (!limpo) return 0;
  let normNum = limpo;
  if (/^\d{1,3}(?:\.\d{3})*,\d{2}$/.test(limpo) || /^\d+,\d{2}$/.test(limpo)) {
    normNum = limpo.replace(/\./g, "").replace(",", ".");
  } else if (/^\d{1,3}(?:,\d{3})*\.\d{2}$/.test(limpo)) {
    normNum = limpo.replace(/,/g, "");
  }
  const n = parseFloat(normNum);
  return Number.isNaN(n) ? 0 : n;
}

function normalizarMoedaBr(rawVal) {
  if (!rawVal) return "";
  const num = moedaBrParaNumero(rawVal);
  if (num <= 0) return "";
  return num.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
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
  const fluxoNorm = (proc?.fluxo || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

  const perfil = obterPerfilContexto(proc?.fluxo || "", subgrupo);
  if (perfil.tipoDocPadrao) return perfil.tipoDocPadrao;

  const listaPermitida = perfil.tiposDoc || [];

  // Regras dedicadas ao fluxo COBRANÇA - GESTÃO DE PROCESSOS
  if (fluxoNorm.includes("cobranca - gestao de processos")) {
    const textoBase = `${proc?.descricao || ""} ${(proc?.anexos || []).map((a) => a.nome).join(" ")}`
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();

    if (textoBase.includes("desconto")) return "AUTORIZAÇÃO DE DESCONTO";
    if (textoBase.includes("devolucao")) return "PAGAMENTO DE DEVOLUÇÃO";
    if (textoBase.includes("credito") || textoBase.includes("aumento")) {
      const valNum = moedaBrParaNumero(proc?.valor || "0");
      return valNum > 50000
        ? "SOLICITAÇÃO DE CRÉDITO/AUMENTO (+50K)"
        : "SOLICITAÇÃO DE CRÉDITO/AUMENTO (ATÉ 50K)";
    }
    if (textoBase.includes("acerto")) return "ACERTO DE CONTAS";
    return "";
  }

  if (subgrupo) {
    const matchDireto = listaPermitida.find(
      (t) =>
        t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase() ===
        subgrupo.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
    );
    if (matchDireto) return matchDireto;
  }

  const anexos = Array.isArray(proc?.anexos) ? proc.anexos : [];
  const temNfse = anexos.some((a) => a.destino === "NFSE");
  const temNfe = anexos.some((a) => a.destino === "NFE") || temNfse || Boolean(proc?.nfe);
  const temBoleto = anexos.some((a) => a.destino === "BOLETO") || Boolean(proc?.linha_digitavel);
  const temOrc = anexos.some((a) => a.destino === "ORÇAMENTO");

  const base = `${subgrupo || ""} ${proc?.fluxo || ""} ${proc?.descricao || ""}`
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

  if (listaPermitida.includes("NOTA FISCAL DE SERVIÇO (NFS-E)") || listaPermitida.includes("NOTA FISCAL (NF-E)")) {
    if (
      temNfse ||
      (temNfe &&
        (base.includes("servico") ||
          base.includes("prestadores") ||
          base.includes("contrato") ||
          base.includes("manutencao") ||
          base.includes("assessoria") ||
          base.includes("consultoria") ||
          base.includes("nfs")))
    ) {
      return "NOTA FISCAL DE SERVIÇO (NFS-E)";
    }
    if (temNfe) return "NOTA FISCAL (NF-E)";
    if (temBoleto) return "BOLETO / FATURA";
    if (temOrc) return "ORÇAMENTO";
    if (base.includes("contrato")) return "CONTRATO";
    return "OUTROS";
  }

  if (base.includes("seminovos") && base.includes("compra") && listaPermitida.includes("COMPRAS AVULSAS DE SEMINOVOS")) {
    return "COMPRAS AVULSAS DE SEMINOVOS";
  }
  if (base.includes("e-commerce") && listaPermitida.includes("COMPRAS (E-COMMERCE)")) {
    return "COMPRAS (E-COMMERCE)";
  }
  if (base.includes("sem nf") && listaPermitida.includes("CONTAS/DESPESAS/ BOLETOS (SEM NF)")) {
    return "CONTAS/DESPESAS/ BOLETOS (SEM NF)";
  }
  if (base.includes("juridica") && listaPermitida.includes("DESPESAS JURÍDICAS")) {
    return "DESPESAS JURÍDICAS";
  }
  if ((base.includes("nfs") || base.includes("servico")) && listaPermitida.includes("NFS DESPESA / SERVICO E CONSUMO")) {
    return "NFS DESPESA / SERVICO E CONSUMO";
  }
  if (listaPermitida.includes("CUSTOS SEM VINCULAÇÃO DE PROPOSTA")) {
    return "CUSTOS SEM VINCULAÇÃO DE PROPOSTA";
  }
  return listaPermitida[0] || "";
}

function resolverTipoPagamentoAutomatico(proc, subgrupo, tipoDoc = "") {
  const fluxo = proc?.fluxo || "";
  if (!processoExigeTipoPagamento(fluxo, subgrupo, tipoDoc)) {
    return "";
  }

  const escolha = document.getElementById("tipo_pagamento_select")?.value || "AUTO";
  if (escolha !== "AUTO") return escolha;

  const baseTexto = [
    subgrupo || "",
    fluxo,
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

function calcularParcelasAutomatico(listaItens) {
  const itens = Array.isArray(listaItens) ? listaItens : [];
  const boletos = itens.filter((it) => it.destino === "BOLETO");

  if (boletos.length > 0) {
    let totalPorBoletos = 0;
    for (const b of boletos) {
      const qtdNoDoc = parseInt(b.qtd_boletos_doc || "1", 10);
      totalPorBoletos += Number.isNaN(qtdNoDoc) || qtdNoDoc < 1 ? 1 : qtdNoDoc;
    }
    return String(Math.max(boletos.length, totalPorBoletos, 1));
  }

  let maxXmlDup = 1;
  for (const it of itens) {
    if (it.ext === "xml") {
      const pXml = parseInt(it.parcelas || "1", 10);
      if (!Number.isNaN(pXml) && pXml > maxXmlDup) maxXmlDup = pXml;
    }
  }
  return String(maxXmlDup);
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

function modulo10Febraban(bloco) {
  let soma = 0;
  let peso = 2;
  for (let i = bloco.length - 1; i >= 0; i--) {
    let prod = parseInt(bloco[i], 10) * peso;
    if (prod > 9) prod = Math.floor(prod / 10) + (prod % 10);
    soma += prod;
    peso = peso === 2 ? 1 : 2;
  }
  const resto = soma % 10;
  return resto === 0 ? 0 : 10 - resto;
}

function modulo11Febraban(bloco, isArrecadacao = false) {
  let soma = 0;
  let peso = 2;
  for (let i = bloco.length - 1; i >= 0; i--) {
    soma += parseInt(bloco[i], 10) * peso;
    peso = peso >= 9 ? 2 : peso + 1;
  }
  const resto = soma % 11;
  if (isArrecadacao) {
    if (resto === 0 || resto === 1) return 0;
    if (resto === 10) return 1;
    return 11 - resto;
  }
  const dv = 11 - resto;
  return dv === 0 || dv === 10 || dv === 11 ? 1 : dv;
}

function validarLinhaDigitavelFebraban(dig) {
  if (dig.length === 47 && !dig.startsWith("8")) {
    const dv1 = modulo10Febraban(dig.slice(0, 9)) === parseInt(dig[9], 10);
    const dv2 = modulo10Febraban(dig.slice(10, 20)) === parseInt(dig[20], 10);
    const dv3 = modulo10Febraban(dig.slice(21, 31)) === parseInt(dig[31], 10);
    const livre = dig.slice(0, 4) + dig.slice(33, 47) + dig.slice(4, 9) + dig.slice(10, 20) + dig.slice(21, 31);
    const dvGeral = modulo11Febraban(livre, false) === parseInt(dig[32], 10);
    return dv1 && dv2 && dv3 && dvGeral;
  }
  if (dig.length === 48 && dig.startsWith("8")) {
    const idValor = dig[2];
    const usaMod10 = idValor === "6" || idValor === "7";
    const usaMod11 = idValor === "8" || idValor === "9";
    if (!usaMod10 && !usaMod11) return false;
    const calc = (b) => (usaMod10 ? modulo10Febraban(b) : modulo11Febraban(b, true));
    return (
      calc(dig.slice(0, 11)) === parseInt(dig[11], 10) &&
      calc(dig.slice(12, 23)) === parseInt(dig[23], 10) &&
      calc(dig.slice(24, 35)) === parseInt(dig[35], 10) &&
      calc(dig.slice(36, 47)) === parseInt(dig[47], 10)
    );
  }
  return false;
}

function decodificarBoletoFebraban(linhaDigitos) {
  const dig = (linhaDigitos || "").replace(/\D/g, "");
  if (!validarLinhaDigitavelFebraban(dig)) {
    return { vencimento: "", valor: "" };
  }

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
  const nt = `${n} ${t}`;

  // 1. Ordem de Servico / Garantia / Entrega -> OUTROS (evita confundir OS com NF ou Boleto)
  if (
    /\bordem\s+de\s+servico\b/.test(t) ||
    /\binformacao\s+de\s+entrega\b/.test(t) ||
    /\bsistema\s+global\s+de\s+gerenciamento\s+de\s+garantia\b/.test(t)
  ) {
    return "OUTROS";
  }

  // 2. Comprovante de Pagamento
  if (
    /\b(comprovante\s+de\s+pagamento|autenticacao\s+bancaria|transacao\s+realizada|comprovante\s+pix|recibo\s+de\s+transferencia)\b/.test(nt) ||
    /\b(comprovante|comp|pix)\b/.test(n)
  ) {
    return "COMPROVANTE DE PAGAMENTO";
  }

  // 3. E-mail de Autorizacao
  if (
    /\b(autorizacao|aprovacao)\b/.test(n) ||
    /\b(de\s+acordo|autorizado\s+por|segue\s+autorizacao)\b/.test(t)
  ) {
    return "EMAIL DE AUTORIZAÇÃO";
  }

  // 4. NFS-e (Nota Fiscal de Servico)
  if (
    /\b(danfse|nfs-?e|nota\s+fiscal\s+de\s+servicos?(?:\s+eletronica)?|dps\s*-\s*declaracao\s+de\s+prestacao)\b/.test(nt)
  ) {
    return "NFSE";
  }

  // 5. NF-e / DANFE / NFAg / NF3e / NFCom
  if (
    ext === "xml" ||
    /\b(danfe|chave\s+de\s+acesso|nota\s+fiscal(?:\s+de\s+[\w\s]+)?\s+eletronica|protocolo\s+de\s+autorizacao)\b/.test(nt) ||
    (/\bnumero\s+da\s+nota\s+fiscal\b/.test(t) && /\bchave\s*:/.test(t)) ||
    /\bnf-?e\b/.test(n)
  ) {
    return "NFE";
  }

  // 6. Boleto / Fatura Bancaria
  if (
    /\b(boleto|ficha\s+de\s+compensacao|recibo\s+do\s+pagador|linha\s+digitavel|nosso\s+numero|pagavel\s+em\s+qualquer\s+banco)\b/.test(nt) ||
    /\bfatura\b/.test(n)
  ) {
    return "BOLETO";
  }

  // 7. Orcamento / Cotacao / Proposta
  if (
    /\b(orcamento|cotacao|proposta\s+comercial|validade\s+da\s+proposta)\b/.test(nt)
  ) {
    return "ORÇAMENTO";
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

function aplicarBinarizacaoCanvas(ctx, width, height, limiar = 175) {
  const imgData = ctx.getImageData(0, 0, width, height);
  const data = imgData.data;
  for (let i = 0; i < data.length; i += 4) {
    const lum = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
    const v = lum >= limiar ? 255 : 0;
    data[i] = v;
    data[i + 1] = v;
    data[i + 2] = v;
  }
  ctx.putImageData(imgData, 0, 0);
}

function prepararImagemParaOcr(dataUrl, modo = "padrao", rotacaoDeg = 0) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      try {
        const ang = ((rotacaoDeg % 360) + 360) % 360;
        const trocaEixos = ang === 90 || ang === 270;
        const srcW = trocaEixos ? (img.height || 1) : (img.width || 1);
        const srcH = trocaEixos ? (img.width || 1) : (img.height || 1);

        const maxDim = modo === "binarizado" ? 2000 : modo === "alto_contraste" ? 1850 : 1650;
        const escala = Math.min(1.6, maxDim / Math.max(srcW, srcH));
        const w = Math.max(1, Math.round(srcW * escala));
        const h = Math.max(1, Math.round(srcH * escala));

        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, w, h);

        if (modo === "binarizado") {
          ctx.filter = "grayscale(100%) contrast(185%) brightness(105%)";
        } else if (modo === "alto_contraste") {
          ctx.filter = "grayscale(100%) contrast(160%) brightness(95%)";
        } else {
          ctx.filter = "grayscale(100%) contrast(125%) brightness(100%)";
        }

        ctx.save();
        ctx.translate(w / 2, h / 2);
        ctx.rotate((ang * Math.PI) / 180);
        const drawW = trocaEixos ? h : w;
        const drawH = trocaEixos ? w : h;
        ctx.drawImage(img, -drawW / 2, -drawH / 2, drawW, drawH);
        ctx.restore();

        if (modo === "binarizado") {
          ctx.filter = "none";
          aplicarBinarizacaoCanvas(ctx, w, h, 172);
        }

        let qualidade = 0.85;
        let out = canvas.toDataURL("image/jpeg", qualidade);
        while (out.length > MAX_BASE64_OCR_BYTES && qualidade > 0.35) {
          qualidade -= 0.08;
          out = canvas.toDataURL("image/jpeg", qualidade);
        }
        resolve(out);
      } catch (_) {
        resolve(dataUrl.length <= MAX_BASE64_OCR_BYTES ? dataUrl : "");
      }
    };
    img.onerror = () => resolve(dataUrl.length <= MAX_BASE64_OCR_BYTES ? dataUrl : "");
    img.src = dataUrl;
  });
}

function leituraPareceIncompletaParaDoc(texto) {
  const t = String(texto || "").trim();
  if (t.length < 25) return true;
  const temCnpjOuCpf = /\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}|\d{3}\.\d{3}\.\d{3}-\d{2}|\b\d{14}\b/.test(t);
  const temValor = /\d{1,3}(?:[\.,]\d{3})*[\.,]\d{2}|r\$/i.test(t);
  const temData = /\b\d{2}[\/\-]\d{2}[\/\-]\d{4}\b/.test(t);
  const temLinha = /\d{5}[\.\s]?\d{5}[\s]?\d{5}/.test(t);
  return !(temCnpjOuCpf || temValor || temData || temLinha);
}

function obterApiKeyOcr() {
  return new Promise((resolve) => {
    try {
      chrome.storage.local.get([CHAVE_OCR_API_KEY], (res) => {
        const k = (res?.[CHAVE_OCR_API_KEY] || "").trim();
        ocrApiKeyAtual = k || OCR_API_KEY_PADRAO;
        resolve(ocrApiKeyAtual);
      });
    } catch (_) {
      resolve(ocrApiKeyAtual || OCR_API_KEY_PADRAO);
    }
  });
}

function mostrarConfigChaveOcrNoLog() {
  const logBox = document.getElementById("log");
  if (!logBox || document.getElementById("boxChaveOcrInline")) return;

  const div = document.createElement("div");
  div.id = "boxChaveOcrInline";
  div.style.cssText =
    "margin:6px 0;padding:6px;border-radius:4px;background:#1e293b;border:1px solid #f59e0b;color:#fef3c7;font-size:11px";
  div.innerHTML = `
    <div style="margin-bottom:4px"><strong>Limite da chave OCR gratuita atingido.</strong> Cole sua chave gratuita (ocr.space/ocrapi/freekey):</div>
    <div style="display:flex;gap:4px">
      <input type="text" id="inpOcrKeyInline" placeholder="Ex: K81234567888957" style="flex:1;padding:3px 6px;font-size:11px;border-radius:3px;border:1px solid #64748b;color:#0f172a" />
      <button type="button" id="btnSalvarOcrKeyInline" style="background:#10b981;color:#fff;border:0;padding:3px 8px;border-radius:3px;cursor:pointer;font-weight:600;font-size:11px">Salvar</button>
    </div>
  `;
  logBox.appendChild(div);
  logBox.scrollTop = logBox.scrollHeight;

  div.querySelector("#btnSalvarOcrKeyInline")?.addEventListener("click", () => {
    const novaChave = (div.querySelector("#inpOcrKeyInline")?.value || "").trim();
    if (!novaChave) return;
    ocrApiKeyAtual = novaChave;
    chrome.storage.local.set({ [CHAVE_OCR_API_KEY]: novaChave }, () => {
      addLog("Nova chave OCR salva! Remova e adicione o arquivo novamente para ler.");
      div.remove();
    });
  });
}

async function consultarOcrSpace(dataUrl, engine = "2", filetype = "") {
  if (!dataUrl) throw new Error("Imagem excedeu o tamanho maximo de 1MB.");
  const apiKey = await obterApiKeyOcr();
  const formData = new FormData();
  formData.append("apikey", apiKey);
  formData.append("language", "por");
  formData.append("OCREngine", engine);
  formData.append("isOverlayRequired", "false");
  formData.append("scale", "true");
  formData.append("detectOrientation", "true");
  if (filetype) formData.append("filetype", filetype);
  formData.append("base64Image", dataUrl);

  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 22000);
  const resp = await fetch("https://api.ocr.space/parse/image", {
    method: "POST",
    body: formData,
    signal: ctrl.signal
  });
  clearTimeout(timer);

  if (resp.status === 429 || resp.status === 403) {
    throw new Error(`Limite de requisicoes OCR atingido (HTTP ${resp.status}).`);
  }
  if (!resp.ok) {
    throw new Error(`HTTP ${resp.status} do servidor OCR`);
  }

  const json = await resp.json();
  if (json?.IsErroredOnProcessing) {
    const msgBruta = Array.isArray(json?.ErrorMessage)
      ? json.ErrorMessage.join("; ")
      : String(json?.ErrorMessage || json?.ErrorDetails || "Erro no OCR");
    throw new Error(msgBruta);
  }
  return (json?.ParsedResults || []).map((r) => r.ParsedText || "").join("\n").trim();
}

async function extrairTextoImagemOCR(base64, mime, nomeArquivo) {
  const originalDataUrl = `data:${mime || "image/jpeg"};base64,${base64}`;
  addLog(`Extraindo dados de "${nomeArquivo}" via OCR...`);

  let ultimoErro = "";
  let melhorTexto = "";

  // Maximo 2 tentativas para nao esgotar a cota gratuita
  const tentativas = [
    { modo: "padrao", rotacao: 0, engine: "2", pausa: 0 },
    { modo: "alto_contraste", rotacao: 0, engine: "1", pausa: 1200 }
  ];

  for (let idx = 0; idx < tentativas.length; idx++) {
    const t = tentativas[idx];
    if (idx > 0 && !leituraPareceIncompletaParaDoc(melhorTexto)) {
      break;
    }
    if (t.pausa > 0) await dormir(t.pausa);
    try {
      const imgPreparada = await prepararImagemParaOcr(originalDataUrl, t.modo, t.rotacao);
      const texto = await consultarOcrSpace(imgPreparada, t.engine);
      if (texto && texto.length > melhorTexto.length) {
        melhorTexto = texto;
      }
      if (texto && !leituraPareceIncompletaParaDoc(texto)) {
        addLog(`OCR concluido para "${nomeArquivo}" (${texto.length} caracteres).`);
        return texto;
      }
    } catch (err) {
      ultimoErro = err.message || String(err);
      if (/maximum\s+10\s+number|limite|rate\s*limit|429|403/i.test(ultimoErro)) {
        break;
      }
    }
  }

  if (melhorTexto) {
    addLog(`OCR concluido com leitura parcial em "${nomeArquivo}" (${melhorTexto.length} caracteres).`);
    return melhorTexto;
  }

  if (/maximum\s+10\s+number|limite|rate\s*limit|429|403/i.test(ultimoErro)) {
    addLog(`Bloqueio de cota OCR em "${nomeArquivo}": ${ultimoErro}`);
    mostrarConfigChaveOcrNoLog();
  } else if (ultimoErro) {
    addLog(`Falha OCR em "${nomeArquivo}": ${ultimoErro}`);
  } else {
    addLog(`Sem texto reconhecido em "${nomeArquivo}".`);
  }

  return "";
}
async function extrairTextoImagemOCR(base64, mime, nomeArquivo) {
  const originalDataUrl = `data:${mime || "image/jpeg"};base64,${base64}`;
  addLog(`Extraindo dados de "${nomeArquivo}" via OCR...`);

  let ultimoErro = "";
  let melhorTexto = "";

  const tentativas = [
    { modo: "padrao", rotacao: 0, engine: "2", pausa: 0 },
    { modo: "alto_contraste", rotacao: 0, engine: "1", pausa: 1200 },
    { modo: "binarizado", rotacao: 0, engine: "2", pausa: 1200 },
    { modo: "alto_contraste", rotacao: 90, engine: "2", pausa: 1200 },
    { modo: "alto_contraste", rotacao: 270, engine: "2", pausa: 1200 }
  ];

  for (let idx = 0; idx < tentativas.length; idx++) {
    const t = tentativas[idx];
    if (idx > 0 && !leituraPareceIncompletaParaDoc(melhorTexto)) {
      break;
    }
    if (t.pausa > 0) await dormir(t.pausa);
    try {
      const imgPreparada = await prepararImagemParaOcr(originalDataUrl, t.modo, t.rotacao);
      const texto = await consultarOcrSpace(imgPreparada, t.engine);
      if (texto && texto.length > melhorTexto.length) {
        melhorTexto = texto;
      }
      if (texto && !leituraPareceIncompletaParaDoc(texto)) {
        addLog(`OCR concluido para "${nomeArquivo}" (${texto.length} caracteres).`);
        return texto;
      }
    } catch (err) {
      ultimoErro = err.message || String(err);
      if (/maximum\s+10\s+number|rate\s*limit|429|403/i.test(ultimoErro)) {
        break;
      }
    }
  }

  if (melhorTexto) {
    addLog(`OCR concluido com leitura parcial em "${nomeArquivo}" (${melhorTexto.length} caracteres).`);
    return melhorTexto;
  }

  if (ultimoErro) {
    addLog(`Leitura OCR limitada em "${nomeArquivo}". Confira ou preencha os campos na fila.`);
  } else {
    addLog(`Sem texto reconhecido em "${nomeArquivo}".`);
  }

  return "";
}

async function renderizarPdfPaginasParaOcr(arrayBuffer, nomeArquivo) {
  const pdfjs = window.pdfjsLib;
  if (!pdfjs || typeof pdfjs.getDocument !== "function") return "";

  try {
    const loadingTask = pdfjs.getDocument({ data: arrayBuffer });
    const pdfDoc = await loadingTask.promise;
    const totalPaginas = Math.min(pdfDoc.numPages || 0, 3);
    let acumulado = "";

    for (let p = 1; p <= totalPaginas; p++) {
      const page = await pdfDoc.getPage(p);
      const viewport = page.getViewport({ scale: 1.75 });
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(viewport.width));
      canvas.height = Math.max(1, Math.round(viewport.height));
      const ctx = canvas.getContext("2d");
      await page.render({ canvasContext: ctx, viewport }).promise;

      let qualidade = 0.82;
      let dataUrl = canvas.toDataURL("image/jpeg", qualidade);
      while (dataUrl.length > MAX_BASE64_OCR_BYTES && qualidade > 0.35) {
        qualidade -= 0.1;
        dataUrl = canvas.toDataURL("image/jpeg", qualidade);
      }

      if (dataUrl.length <= MAX_BASE64_OCR_BYTES) {
        if (acumulado) await dormir(1100);
        const txtPag = await consultarOcrSpace(dataUrl, "2");
        if (txtPag) acumulado += `\n${txtPag}`;
      }
    }

    if (acumulado.trim()) {
      addLog(`OCR por pagina de PDF concluido para "${nomeArquivo}".`);
    }
    return acumulado.trim();
  } catch (_) {
    return "";
  }
}
async function extrairTextoPdfViaOCR(b64, fileName, buffer) {
  const limiteBytes = typeof MAX_BASE64_OCR_BYTES !== "undefined" ? MAX_BASE64_OCR_BYTES : 900 * 1024;

  // 1. Se tiver buffer e pdf.js, renderiza ate 2 paginas em JPEG comprimido (resolve PDFs > 900KB)
  if (buffer && pdfjsLib) {
    try {
      addLog(`PDF "${fileName}" sem texto selecionavel; convertendo paginas para OCR...`);
      const pdfDoc = await pdfjsLib.getDocument({ data: new Uint8Array(buffer) }).promise;
      const maxPags = Math.min(pdfDoc.numPages, 2);
      let acumulado = "";

      for (let p = 1; p <= maxPags; p++) {
        const page = await pdfDoc.getPage(p);
        const viewport = page.getViewport({ scale: 1.6 });
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(viewport.width));
        canvas.height = Math.max(1, Math.round(viewport.height));

        const ctx = canvas.getContext("2d");
        await page.render({ canvasContext: ctx, viewport }).promise;

        let qualidade = 0.82;
        let dataUrl = canvas.toDataURL("image/jpeg", qualidade);
        while (dataUrl.length > limiteBytes && qualidade > 0.35) {
          qualidade -= 0.1;
          dataUrl = canvas.toDataURL("image/jpeg", qualidade);
        }

        if (dataUrl.length <= limiteBytes) {
          if (acumulado) await dormir(1100);
          const txtPag = await consultarOcrSpace(dataUrl, `${fileName}_p${p}.jpg`);
          if (txtPag) acumulado += `\n${txtPag}`;
        }
      }

      if (acumulado.trim()) {
        addLog(`OCR de PDF concluido para "${fileName}" (${acumulado.trim().length} caracteres).`);
        return acumulado.trim();
      }
    } catch (err) {
      console.warn("Falha no OCR via canvas pdf.js:", err);
    }
  }

  // 2. Fallback direto se o PDF bruto couber no limite do OCR
  if (b64 && b64.length <= limiteBytes) {
    const txtDireto = await consultarOcrSpace(`data:application/pdf;base64,${b64}`, fileName);
    if (txtDireto) return txtDireto.trim();
  }

  addLog(`Aviso: nao foi possivel extrair texto via OCR de "${fileName}".`);
  return "";
}

async function extrairTextoPdfNativo(buffer) {
  if (!pdfjsLib) return "";
  try {
    const loadingTask = pdfjsLib.getDocument({ data: new Uint8Array(buffer) });
    const pdf = await loadingTask.promise;
    const paginasTexto = [];

    for (let numPag = 1; numPag <= pdf.numPages; numPag++) {
      const page = await pdf.getPage(numPag);
      const content = await page.getTextContent();

      const itens = content.items
        .filter((it) => it.str && it.str.trim())
        .map((it) => ({
          str: it.str,
          x: it.transform[4],
          y: Math.round(it.transform[5] / 4) * 4
        }))
        .sort((a, b) => (b.y !== a.y ? b.y - a.y : a.x - b.x));

      let linhaAtualY = null;
      let linhaTexto = [];
      const linhasPagina = [];

      for (const item of itens) {
        if (linhaAtualY === null || Math.abs(item.y - linhaAtualY) <= 4) {
          linhaAtualY = item.y;
          linhaTexto.push(item.str.trim());
        } else {
          linhasPagina.push(linhaTexto.join(" "));
          linhaAtualY = item.y;
          linhaTexto = [item.str.trim()];
        }
      }
      if (linhaTexto.length) linhasPagina.push(linhaTexto.join(" "));
      paginasTexto.push(linhasPagina.join("\n"));
    }

    return paginasTexto.join("\n\n").trim();
  } catch (err) {
    console.warn("Falha ao ler PDF com pdf.js:", err);
    return "";
  }
}

function sanitizarDigitosOcr(str) {
  return String(str || "")
    .replace(/[OoQq]/g, "0")
    .replace(/[Il|]/g, "1")
    .replace(/[Ss]/g, "5")
    .replace(/[Bb]/g, "8")
    .replace(/\D/g, "");
}

function extrairChaveAcesso44(txtNorm) {
  const direto = txtNorm.match(/\b(\d{44})\b/);
  if (direto) return direto[1];

  const modelosValidos = ["55", "57", "62", "65", "66", "75"];
  const blocos = txtNorm.match(/(?:[0-9OoIlSsBb][\s\.\-]*){44}/g) || [];
  for (const b of blocos) {
    const dig = sanitizarDigitosOcr(b);
    if (dig.length === 44 && modelosValidos.includes(dig.slice(20, 22))) {
      return dig;
    }
  }
  return "";
}

function extrairNumeroNfDoTexto(txtNorm, fileName) {
  const padroes = [
    /n[úu]mero\s+(?:da\s+)?(?:nfs-?e|nota(?:\s+fiscal)?|dps)[^0-9]{0,95}\b0*([0-9]{1,3}(?:[\.,][0-9]{3})+|[0-9]{1,16})\b/i,
    /(?:n[º°o\.]*|num(?:ero|[\.:])?)\s*(?:da\s*)?(?:nf-?s?-?e?|nota\s*fiscal(?:\s+de\s+servi[çc]os?)?|danf-?s?-?e?|fatura|cupom)\s*[:\-]?\s*0*([0-9]{1,3}(?:[\.,][0-9]{3})+|[0-9]{1,16})\b/i,
    /(?:nf-?s?-?e?|nota\s*fiscal(?:\s+de\s+servi[çc]os?)?|danf-?s?-?e?)\s*(?:n[º°o\.]*|num(?:ero|[\.:])?)?\s*[:\-]?\s*0*([0-9]{1,3}(?:[\.,][0-9]{3})+|[0-9]{1,16})\b/i,
    /\bn[º°o]\s*[:\-]?\s*0*([0-9]{1,3}(?:[\.,][0-9]{3})+|[0-9]{1,15})\b/i
  ];

  for (const re of padroes) {
    const m = txtNorm.match(re);
    if (m && m[1]) {
      const limpo = m[1].replace(/[^\d]/g, "").replace(/^0+/, "");
      if (limpo && limpo.length <= 16) return limpo;
    }
  }

  const dig44 = extrairChaveAcesso44(txtNorm);
  if (dig44.length === 44) {
    const nfChave = dig44.slice(25, 34).replace(/^0+/, "");
    if (nfChave) return nfChave;
  }

  const mNome =
    (fileName || "").match(/(?:nf|nota|doc)[-_#\s]*0*([0-9]{1,10})/i) ||
    (fileName || "").match(/[-_](\d{3,10})[-_.]/);
  if (mNome && mNome[1]) {
    const limpo = mNome[1].replace(/[^\d]/g, "").replace(/^0+/, "");
    if (limpo) return limpo;
  }

  return "";
}

function extrairNrDocumentoBoleto(txtNorm) {
  const mLinha = txtNorm.match(
    /data\s*(?:do\s*)?documento\s+nr\.?\s*(?:do\s*)?documento[^0-9]{0,60}\d{2}[\/\-]\d{2}[\/\-]\d{4}\s+(?:nf\s*)?0*([0-9]{1,12})(?:[\-\/][0-9A-Za-z]+)?\b/i
  );
  if (mLinha && mLinha[1]) {
    const limpo = mLinha[1].replace(/^0+/, "");
    if (limpo && limpo.length <= 12) return limpo;
  }

  const mDir = txtNorm.match(
    /nr\.?\s*(?:do\s*)?documento\s*[:\-]?\s*(?:nf\s*)?0*([0-9]{1,12})(?:[\-\/][0-9A-Za-z]+)?\b/i
  );
  if (mDir && mDir[1]) {
    const limpo = mDir[1].replace(/^0+/, "");
    if (limpo && limpo.length <= 12) return limpo;
  }

  return "";
}

function extrairFornecedorPorAncoragemCnpj(txtNorm, cnpjEmit) {
  if (!cnpjEmit || cnpjEmit.length !== 14) return "";
  const cnpjMasc = `${cnpjEmit.slice(0, 2)}.${cnpjEmit.slice(2, 5)}.${cnpjEmit.slice(5, 8)}/${cnpjEmit.slice(8, 12)}-${cnpjEmit.slice(12)}`;
  let idx = txtNorm.indexOf(cnpjMasc);
  if (idx === -1) idx = txtNorm.indexOf(cnpjEmit);
  if (idx === -1) return "";

  const janelaDepois = txtNorm.slice(idx + 14, idx + 240);
  const mRotuloDepois = janelaDepois.match(
    /(?:nome\s*\/\s*nome\s*empresarial|nome\s*\/\s*raz[ãa]o\s*social|nome\s*empresarial|raz[ãa]o\s*social|benefici[áa]rio|emitente)\s*[:\-]?\s*([A-ZÀ-Ú][A-ZÀ-Ú0-9\s\.\-&\/]{4,65})/i
  );
  if (mRotuloDepois && mRotuloDepois[1]) {
    const cand = limparNomeFornecedor(mRotuloDepois[1]);
    if (!ehFornecedorInvalido(cand)) return cand;
  }

  const mNomeAltoDepois = janelaDepois.match(/\b([A-ZÀ-Ú]{3,}(?:\s+(?:DE|DA|DO|DOS|DAS|E|[A-ZÀ-Ú]{2,})){1,6})\b/);
  if (mNomeAltoDepois && mNomeAltoDepois[1]) {
    const cand = limparNomeFornecedor(mNomeAltoDepois[1]);
    if (!ehFornecedorInvalido(cand)) return cand;
  }

  const janelaAntes = txtNorm.slice(Math.max(0, idx - 140), idx);
  const mNomeAltoAntes = janelaAntes.match(/([A-ZÀ-Ú]{3,}(?:\s+(?:DE|DA|DO|DOS|DAS|E|[A-ZÀ-Ú]{2,})){1,6})\s*(?:cnpj|cpf|nif|insc|\-|\|)?\s*$/i);
  if (mNomeAltoAntes && mNomeAltoAntes[1]) {
    const cand = limparNomeFornecedor(mNomeAltoAntes[1]);
    if (!ehFornecedorInvalido(cand)) return cand;
  }

  return "";
}

function extrairLinhasDigitaveisInteligente(textoOriginal, txtNorm) {
  const candidatos = [];
  const baseTexto = `${textoOriginal || ""}\n${txtNorm || ""}`;

  // 1. Boletos bancarios (47 digitos, inclusive quebrados em 2 linhas no PDF)
  const reBoleto47 = /(?:[0-9OoIlSsBb][\.\s\-]?){5}(?:[0-9OoIlSsBb][\.\s\-]?){5}(?:[0-9OoIlSsBb][\.\s\-]?){5}(?:[0-9OoIlSsBb][\.\s\-]?){6}(?:[0-9OoIlSsBb][\.\s\-]?){5}(?:[0-9OoIlSsBb][\.\s\-]?){6}[0-9OoIlSsBb][\.\s\-]?(?:[0-9OoIlSsBb][\.\s\-]?){14}/g;
  for (const m of baseTexto.matchAll(reBoleto47)) {
    candidatos.push(sanitizarDigitosOcr(m[0]));
  }

  const p1 = txtNorm.match(/\b(\d{5}\.\d{5}\s+\d{5}\.\d{6})\b/);
  const p2 = txtNorm.match(/\b(\d{5}\.\d{6}\s+\d\s+\d{14})\b/);
  if (p1 && p2) {
    candidatos.unshift(sanitizarDigitosOcr(`${p1[1]}${p2[1]}`));
  }

  // 2. Arrecadacao / Concessionarias (48 digitos + ate 12 espacos/hifens = ate 60 chars)
  const reArrecadacao48 = /\b8(?:[0-9OoIlSsBb][\s\.\-]?){46,60}\b/g;
  for (const m of baseTexto.matchAll(reArrecadacao48)) {
    candidatos.push(sanitizarDigitosOcr(m[0]));
  }

  const unicos = Array.from(new Set(candidatos.filter((c) => c.length === 47 || c.length === 48)));
  const validos = unicos.filter((c) => typeof validarLinhaDigitavelFebraban === "function" && validarLinhaDigitavelFebraban(c));

  return {
    principal: validos[0] || unicos[0] || "",
    valida: validos.length > 0,
    quantidade: validos.length || unicos.length || 1
  };
}

function extrairValorInteligente(textoOriginal, txtNorm, valorCodigoBarras = "") {
  const numBarras = moedaBrParaNumero(valorCodigoBarras);
  const candidatos = new Map();

  const registrarCandidato = (valorStr, contextoAntes, contextoDepois, bonusBase = 0) => {
    const norm = normalizarMoedaBr(valorStr);
    const num = moedaBrParaNumero(norm);
    if (!norm || num <= 0) return;

    const antes = (contextoAntes || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    const depois = (contextoDepois || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    let score = bonusBase;

    // Pontuacao positiva: rotulos de valor principal do documento
    if (/(?:valor\s+liquido(?:\s+da\s+nfs-?e)?|total\s+a\s+pagar|valor\s+a\s+pagar|valor\s+cobrado|valor\s+do\s+documento|\(=\)\s*valor)/.test(antes)) {
      score += 150;
    } else if (/(?:valor\s+total\s+(?:da\s+nota|dos\s+servicos|geral)|total\s*\(\s*r\$\s*\)|total\s+(?:geral|nf|nota)|valor\s+da\s+nota)/.test(antes)) {
      score += 130;
    } else if (/(?:valor\s+dos\s+servicos|\btotal\b|\bvalor\b)/.test(antes)) {
      score += 55;
    }

    if (/r\$\s*$/.test(antes)) {
      score += 20;
    }

    // Penalidades fortes: tributos aproximados, impostos retidos, precos unitarios, juros/multa
    if (/(?:aproximado\s+de\s+tributos|tributos|impostos|pis\b|cofins|icms|iss\b|irrf|inss|csll|retencao|aliquota|base\s+de\s+calculo)/.test(`${antes} ${depois}`)) {
      score -= 220;
    }
    if (/(?:por\s+m3|\/m3|por\s+unidade|unitario|unit\.|ate\s+\d+\s+m3|acima\s+\d+\s+m3)/.test(`${antes.slice(-35)} ${depois.slice(0, 25)}`)) {
      score -= 200;
    }
    if (/(?:juros|multa|mora|desconto|abatimento|acrescimo|tarifa|iof)/.test(antes.slice(-45))) {
      score -= 140;
    }

    // Bonus se bater exatamente com o valor matematico do codigo de barras
    if (numBarras > 0 && Math.abs(num - numBarras) < 0.01) {
      score += 300;
    }

    const atual = candidatos.get(norm) || { valor: norm, num, melhorScore: -9999, ocorrencias: 0 };
    atual.ocorrencias += 1;
    if (score > atual.melhorScore) atual.melhorScore = score;
    candidatos.set(norm, atual);
  };

  // Analisa preservando quebras de linha (olha ate 2 linhas acima para tabelas em 2 colunas)
  const linhas = String(textoOriginal || "").split(/\r?\n/);
  for (let i = 0; i < linhas.length; i++) {
    const prefixoAnterior = `${linhas[i - 2] || ""} ${linhas[i - 1] || ""}`.trim();
    const blocoContexto = `${prefixoAnterior} ${linhas[i]}`;
    const reNum = /\b(\d{1,3}(?:\.\d{3})*,\d{2})\b/g;
    let m;
    while ((m = reNum.exec(linhas[i])) !== null) {
      const posGlobal = (prefixoAnterior ? prefixoAnterior.length + 1 : 0) + m.index;
      const antes = blocoContexto.slice(Math.max(0, posGlobal - 110), posGlobal);
      const depois = `${linhas[i].slice(m.index + m[0].length)} ${linhas[i + 1] || ""}`.slice(0, 45);
      registrarCandidato(m[1], antes, depois, 10);
    }
  }

  // Analisa tambem no texto linearizado para casos de PDF em bloco unico
  const reNorm = /\b(\d{1,3}(?:\.\d{3})*,\d{2})\b/g;
  let mn;
  while ((mn = reNorm.exec(txtNorm)) !== null) {
    const antes = txtNorm.slice(Math.max(0, mn.index - 80), mn.index);
    const depois = txtNorm.slice(mn.index + mn[0].length, mn.index + mn[0].length + 40);
    registrarCandidato(mn[1], antes, depois, 0);
  }

  if (numBarras > 0 && !candidatos.has(valorCodigoBarras)) {
    candidatos.set(valorCodigoBarras, { valor: valorCodigoBarras, num: numBarras, melhorScore: 280, ocorrencias: 1 });
  }

  const ranking = Array.from(candidatos.values())
    .map((c) => ({
      ...c,
      scoreFinal: c.melhorScore + Math.min(c.ocorrencias - 1, 3) * 30
    }))
    .sort((a, b) => b.scoreFinal - a.scoreFinal || b.num - a.num);

  return ranking.length > 0 ? ranking[0].valor : "";
}

function extrairDatasInteligente(textoOriginal, txtNorm, vencimentoBarras = "") {
  let emissao = "";
  let vencimento = "";
  let auto48h = false;

  const base = `${textoOriginal || ""}\n${txtNorm || ""}`;

  const mEmissao = base.match(
    /(?:data\s*(?:de\s*)?emiss[ãa]o|data\s*do\s*documento|data\s*hora\s*de\s*emiss[ãa]o|emiss[ãa]o)\s*[:\-]?\s*(\d{2}[\/\-]\d{2}[\/\-]\d{4})/i
  );
  if (mEmissao) emissao = normalizarDataBr(mEmissao[1]);

  const mVenc = base.match(
    /(?:vencimento|vencto|pag[áa]vel\s*at[ée]|data\s*limite)\s*[:\-]?\s*(\d{2}[\/\-]\d{2}[\/\-]\d{4})/i
  );
  if (mVenc) {
    vencimento = normalizarDataBr(mVenc[1]);
  } else if (vencimentoBarras) {
    vencimento = vencimentoBarras;
  } else {
    // Coleta datas ignorando "proxima leitura" ou "leitura anterior"
    const datasValidas = [];
    const reData = /\b(\d{2}[\/\-]\d{2}[\/\-]\d{4})\b/g;
    let md;
    while ((md = reData.exec(txtNorm)) !== null) {
      const antes = txtNorm.slice(Math.max(0, md.index - 40), md.index).toLowerCase();
      if (/leitura|nascimento|validade\s+cadastro/.test(antes)) continue;
      const dNorm = normalizarDataBr(md[1]);
      if (dNorm && dNorm !== emissao) datasValidas.push(dNorm);
    }
    if (datasValidas.length > 0) {
      vencimento = datasValidas[0];
    } else {
      vencimento = calcularVencimento48hUteis(emissao);
      auto48h = true;
    }
  }

  return { emissao, vencimento, auto48h };
}
function validarCnpjMatematico(cnpj) {
  const dig = String(cnpj || "").replace(/\D/g, "");
  if (dig.length !== 14 || /^(\d)\1{13}$/.test(dig)) return false;

  const calcDv = (base, pesos) => {
    let soma = 0;
    for (let i = 0; i < pesos.length; i++) {
      soma += parseInt(base[i], 10) * pesos[i];
    }
    const resto = soma % 11;
    return resto < 2 ? 0 : 11 - resto;
  };

  const dv1 = calcDv(dig.slice(0, 12), [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]);
  const dv2 = calcDv(dig.slice(0, 13), [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]);
  return dv1 === parseInt(dig[12], 10) && dv2 === parseInt(dig[13], 10);
}

function ehNomeEnderecoOuInvalido(nome) {
  const n = String(nome || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toUpperCase()
    .replace(/\s+/g, " ")
    .trim();

  if (!n || n.length < 4) return true;

  const bloqueadosExatos = new Set([
    "SAO SEBASTIAO",
    "CENTRO",
    "PATOS",
    "CAMPINA GRANDE",
    "JOAO PESSOA",
    "PARAIBA",
    "BRASIL",
    "TOMADOR",
    "PRESTADOR",
    "PAGADOR",
    "BENEFICIARIO",
    "SACADO",
    "CLIENTE",
    "ENDERECO",
    "BAIRRO",
    "MUNICIPIO",
    "NAO IDENTIFICADO"
  ]);

  if (bloqueadosExatos.has(n)) return true;
  if (/^(?:RUA|AV\.?|AVENIDA|TRAVESSA|RODOVIA|BR-\d+|BAIRRO|CEP|MUNICIPIO|UF)\b/.test(n)) return true;
  if (/D\.?\s*SILVEIRA\s+VEICULOS/.test(n) || /CHEVROLET\s+D\.?\s*SILVEIRA/.test(n)) return true;
  return false;
}

function decodificarVencimentoEValorFebraban(linha47) {
  const dig = (linha47 || "").replace(/\D/g, "");
  if (dig.length !== 47) return { vencimento: "", valor: "" };

  const fator = parseInt(dig.slice(33, 37), 10);
  const valorCentavos = parseInt(dig.slice(37, 47), 10);

  let vencimento = "";
  if (fator >= 1000) {
    const base = new Date(2025, 1, 22);
    base.setDate(base.getDate() + (fator - 1000));
    const dd = String(base.getDate()).padStart(2, "0");
    const mm = String(base.getMonth() + 1).padStart(2, "0");
    vencimento = `${dd}/${mm}/${base.getFullYear()}`;
  }

  let valor = "";
  if (valorCentavos > 0) {
    valor = (valorCentavos / 100).toLocaleString("pt-BR", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  }

  return { vencimento, valor };
}

function enriquecerCamposEstruturadosPdf(baseInfo, texto, fileName) {
  const bruto = String(texto || "");
  if (!bruto.trim()) return;

  const cnpjFilialAtiva = obterCnpjEmpresaAtiva();
  const cnpjsGrupo = new Set(
    (typeof CNPJS_PROPRIOS !== "undefined" && Array.isArray(CNPJS_PROPRIOS) ? CNPJS_PROPRIOS : [])
      .map((c) => String(c).replace(/\D/g, ""))
  );
  cnpjsGrupo.add(cnpjFilialAtiva);

  // 2. Descarta apenas o CNPJ da filial ativa (tomador/pagador) e CNPJs invalidos
  if (baseInfo.cnpj_emit && (!validarCnpjMatematico(baseInfo.cnpj_emit) || baseInfo.cnpj_emit === cnpjFilialAtiva)) {
    baseInfo.cnpj_emit = "";
  }

  const cnpjsFormatados = Array.from(
    textoSemCodigoBarras.matchAll(/(\d{2}\s*\.\s*\d{3}\s*\.\s*\d{3}\s*\/\s*\d{4}\s*-\s*\d{2})/g)
  ).map((m) => m[1].replace(/\D/g, ""));

  const cnpjsSoltos = Array.from(
    textoSemCodigoBarras.matchAll(/\b(\d{14})\b/g)
  ).map((m) => m[1]);

  const todosCnpjs = [...cnpjsFormatados, ...cnpjsSoltos].filter(
    (c) => c.length === 14 && c !== cnpjFilialAtiva && validarCnpjMatematico(c)
  );

  // Prioriza CNPJ externo; se for operacao interna, usa o CNPJ da outra filial do grupo
  const cnpjValido = todosCnpjs.find((c) => !cnpjsGrupo.has(c)) || todosCnpjs[0];

  if (cnpjValido) {
    baseInfo.cnpj_emit = cnpjValido;
  }

  // 3. Descarta fornecedor invalido/bairro (como SAO SEBASTIAO) e extrai Razao Social real
  if (ehNomeEnderecoOuInvalido(baseInfo.fornecedor)) {
    baseInfo.fornecedor = "";
  }

  // Foca antes da secao de Tomador/Pagador para evitar capturar dados da propria concessionaria
  const blocoPrestador = bruto.split(/TOMADOR\s+DE\s+SERVI[ÇC]OS|Pagador\s*:?\s*D\.?\s*SILVEIRA/i)[0] || bruto;

  const candidatosNome = [];
  const padroesNome = [
    /(?:Raz[ãa]o\s+Social|Benefici[áa]rio|Empresa)\s*:?\s*([A-ZÀ-Ú0-9][A-ZÀ-Ú0-9\s.&\-]{3,75}?(?:LTDA|S\.?A\.?|EIRELI|ME|EPP))/gi,
    /(?:Nome\s*\/\s*Raz[ãa]o\s+Social)\s*:?\s*([^\n\r]{5,75})/gi
  ];

  for (const rx of padroesNome) {
    let m;
    while ((m = rx.exec(blocoPrestador)) !== null) {
      const limpo = m[1]
        .replace(/\bMO\s+TORS\b/gi, "MOTORS")
        .replace(/\bVEI\s+CULOS\b/gi, "VEICULOS")
        .replace(/\s{2,}/g, " ")
        .trim();
      if (!ehNomeEnderecoOuInvalido(limpo)) {
        candidatosNome.push(limpo.toUpperCase());
      }
    }
  }

  if (candidatosNome.length > 0) {
    baseInfo.fornecedor = candidatosNome[0];
  }

  const dadosFebraban = decodificarVencimentoEValorFebraban(baseInfo.linha_digitavel);

  // 4. Numero da NFS-e / Nota Fiscal
  let nfReal = "";
  const mNfseNum = bruto.match(/N[úu]mero\s+da\s+NFS-?e[\s:\r\n]*(\d{4,15})/i);
  if (mNfseNum) {
    nfReal = mNfseNum[1].replace(/^202\d0+/, "") || mNfseNum[1];
  }
  if (!nfReal) {
    const mNomeArq = String(fileName || "").match(/\bnfse[\s_-]*(\d{3,10})\b/i);
    if (mNomeArq) nfReal = mNomeArq[1];
  }
  if (!nfReal) {
    const mNfBoleto = bruto.match(/\bNf\.?\s*(\d{3,10})\b/i);
    if (mNfBoleto) nfReal = mNfBoleto[1];
  }
  if (nfReal && (!baseInfo.nfe || baseInfo.nfe.length <= 2)) {
    baseInfo.nfe = nfReal;
  }

  // 5. Valor total
  const mValorNota =
    bruto.match(/VALOR\s+TOTAL\s+DA\s+NOTA\s*=?\s*R?\$?\s*([\d.]+,\d{2})/i) ||
    bruto.match(/Valor\s+do\s+Documento[\s\S]{0,60}?R?\$?\s*([\d.]+,\d{2})/i) ||
    bruto.match(/Servi[çc]os\+Itens:\s*([\d.]+,\d{2})/i);

  if (mValorNota) {
    baseInfo.valor = mValorNota[1];
  } else if (dadosFebraban.valor && (!baseInfo.valor || baseInfo.valor === "0,00")) {
    baseInfo.valor = dadosFebraban.valor;
  }

  // 6. Vencimento real
  const mVenc = bruto.match(/\bVencimento\b[\s\S]{0,40}?(\d{2}\/\d{2}\/\d{4})/i);
  if (mVenc) {
    baseInfo.vencimento = mVenc[1];
    baseInfo.vencimento_auto_48h = false;
  } else if (dadosFebraban.vencimento) {
    baseInfo.vencimento = dadosFebraban.vencimento;
    baseInfo.vencimento_auto_48h = false;
  }

  // 7. Data de emissao
  const mEmi =
    bruto.match(/Data\s+e\s+Hora\s+de\s+Emiss[ãa]o[\s:\r\n]*(\d{2}\/\d{2}\/\d{4})/i) ||
    bruto.match(/Data\s+Documento[\s:\r\n]*(\d{2}\/\d{2}\/\d{4})/i);
  if (mEmi && !baseInfo.data_emissao) {
    baseInfo.data_emissao = mEmi[1];
  }

  if (baseInfo.fornecedor) {
    baseInfo.descricao = `Pagamento ${baseInfo.fornecedor}${baseInfo.nfe ? " - Doc " + baseInfo.nfe : ""}`;
  }
}
function preencherCamposPorTextoExtraido(baseInfo, texto, fileName) {
  const txtNorm = (texto || "").replace(/\s+/g, " ").trim();
  const nomeLower = (fileName || "").toLowerCase();
  const txtLower = `${txtNorm} ${nomeLower}`.toLowerCase();

  // 1. Extracao de CNPJ emitente (ignorando CNPJs proprios)
  const cnpjsFormatados = txtNorm.match(/[0-9OoIlBb]{2}\s*\.\s*[0-9OoIlBb]{3}\s*\.\s*[0-9OoIlBb]{3}\s*\/\s*[0-9OoIlBb]{4}\s*-\s*[0-9OoIlBb]{2}/g) || [];
  for (const c of cnpjsFormatados) {
    const limpo = sanitizarDigitosOcr(c);
    if (limpo.length === 14 && !CNPJS_PROPRIOS.includes(limpo) && validarDigitosCnpj(limpo)) {
      baseInfo.cnpj_emit = limpo;
      break;
    }
  }

  if (!baseInfo.cnpj_emit) {
    for (const c of cnpjsFormatados) {
      const limpo = sanitizarDigitosOcr(c);
      if (limpo.length === 14 && !CNPJS_PROPRIOS.includes(limpo)) {
        baseInfo.cnpj_emit = limpo;
        break;
      }
    }
  }

  if (!baseInfo.cnpj_emit) {
    const cnpjsSoltos = txtNorm.match(/\b\d{14}\b/g) || [];
    for (const c of cnpjsSoltos) {
      if (!CNPJS_PROPRIOS.includes(c) && !/^202\d{11}$/.test(c) && validarDigitosCnpj(c)) {
        baseInfo.cnpj_emit = c;
        break;
      }
    }
  }

  // 2. Fornecedores conhecidos (so aplica se nao houver outro CNPJ valido ja identificado)
  const conhecido = FORNECEDORES_CONHECIDOS.find((f) => f.termos.some((t) => txtLower.includes(t)));
  if (conhecido && (!baseInfo.cnpj_emit || baseInfo.cnpj_emit === conhecido.cnpj)) {
    baseInfo.fornecedor = conhecido.nome;
    baseInfo.cnpj_emit = conhecido.cnpj;
  } else if (nomeLower.includes("fatura-detalhada") || txtLower.includes("0463439787")) {
    baseInfo.fornecedor = "TELEFÔNICA BRASIL S.A (VIVO)";
    baseInfo.cnpj_emit = "02558157013574";
  }

  if (!baseInfo.fornecedor && baseInfo.cnpj_emit && cacheFornecedoresLocal[baseInfo.cnpj_emit]) {
    baseInfo.fornecedor = cacheFornecedoresLocal[baseInfo.cnpj_emit];
  }

  if (!baseInfo.fornecedor) {
    const regexBenef =
      /(?:nome\s*\/\s*nome\s*empresarial|nome\s*\/\s*raz[ãa]o\s*social|nome\s*empresarial|raz[ãa]o\s*social|benefici[áa]rio(?:\s*final)?|cedente|emitente(?:\s*da\s*nfs-?e)?|prestador(?:\s+de\s+servi[çc]os)?|fornecedor)\s*[:\-]?\s*([A-ZÀ-Ú0-9\s\.\-&\/]{4,70})/gi;
    let mBenef;
    while ((mBenef = regexBenef.exec(txtNorm)) !== null) {
      const candidato = limparNomeFornecedor(
        mBenef[1].split(
          /\b(?:cnpj|cpf|nif|ag[êe]ncia|vencimento|valor|endere[çc]o|munic[íi]pio|inscri[çc][ãa]o|nome\s*fantasia|telefone|e-?mail|cep|data\s*(?:do\s*)?documento|nr\.?\s*(?:do\s*)?documento|esp[ée]cie|aceite|nosso\s*n|carteira|pagador|sacado)\b/i
        )[0]
      );
      if (!ehFornecedorInvalido(candidato)) {
        baseInfo.fornecedor = candidato;
        break;
      }
    }
  }

  if (!baseInfo.fornecedor) {
    const regexRazao = /\b[A-ZÀ-Ú0-9][A-ZÀ-Ú0-9\s\.\-&]{3,55}\b(?:S\.?A\.?|S\/A|LTDA|EIRELI|MEI|ME|EPP)(?=$|[\s,\.\-\/])/g;
    let mRazao;
    while ((mRazao = regexRazao.exec(txtNorm)) !== null) {
      const candidato = limparNomeFornecedor(mRazao[0]);
      if (!ehFornecedorInvalido(candidato)) {
        baseInfo.fornecedor = candidato;
        break;
      }
    }
  }

  if (!baseInfo.fornecedor && baseInfo.cnpj_emit) {
    const porCnpj = extrairFornecedorPorAncoragemCnpj(txtNorm, baseInfo.cnpj_emit);
    if (!ehFornecedorInvalido(porCnpj)) {
      baseInfo.fornecedor = porCnpj;
    }
  }

  if (baseInfo.fornecedor) {
    baseInfo.fornecedor = limparNomeFornecedor(baseInfo.fornecedor);
    if (ehFornecedorInvalido(baseInfo.fornecedor)) {
      baseInfo.fornecedor = "";
    }
  }

  // 3. Linha digitavel / Codigo de barras (47 ou 48 digitos com espacos)
  const infoBarras = extrairLinhasDigitaveisInteligente(texto, txtNorm);
  if (infoBarras.principal) {
    baseInfo.linha_digitavel = infoBarras.principal;
    baseInfo.qtd_boletos_doc = infoBarras.quantidade;
  }

  const decod = infoBarras.valida ? decodificarBoletoFebraban(baseInfo.linha_digitavel) : { vencimento: "", valor: "" };

  // 4. Datas inteligentes (Emissao e Vencimento)
  const datas = extrairDatasInteligente(texto, txtNorm, decod.vencimento);
  if (datas.emissao) baseInfo.data_emissao = datas.emissao;
  baseInfo.vencimento = datas.vencimento;
  baseInfo.vencimento_auto_48h = datas.auto48h;

  // 5. Valor inteligente por pontuacao semantica + cruzamento com codigo de barras
  const valorCalculado = extrairValorInteligente(texto, txtNorm, decod.valor);
  if (valorCalculado) {
    baseInfo.valor = valorCalculado;
  }

  // 6. Numero da Nota Fiscal / Documento
  const isConcessionariaFatura = /\b(?:fatura-detalhada|vivo|energisa|cagepa)\b/i.test(txtLower);
  const nfExtraida = extrairNumeroNfDoTexto(txtNorm, fileName);
  if (nfExtraida) {
    baseInfo.nfe = nfExtraida;
  } else if (!isConcessionariaFatura) {
    const nrDocBoleto = extrairNrDocumentoBoleto(txtNorm);
    if (nrDocBoleto) {
      baseInfo.nfe = nrDocBoleto;
    }
  } else if (isConcessionariaFatura && !baseInfo.nfe) {
    const mConta =
      txtNorm.match(/(?:n[º°o]?\s*da\s*conta|conta|matr[íi]cula)\s*[:\-]?\s*(\d{6,12})/i) ||
      nomeLower.match(/[-_](\d{7,12})[-_]/);
    if (mConta && mConta[1]) baseInfo.nfe = mConta[1];
  }

  const mMesRef = txtNorm.match(/m[êe]s\s*(?:de\s*)?refer[êe]ncia\s*[:\-]?\s*(\d{2}\/\d{4})/i);
  baseInfo.mes_referencia = mMesRef ? mMesRef[1] : derivarMesReferenciaBr(baseInfo.data_emissao, baseInfo.vencimento);

  if (baseInfo.fornecedor) {
    baseInfo.descricao = `Pagamento ${baseInfo.fornecedor}${mMesRef ? " - Ref. " + mMesRef[1] : ""}${baseInfo.nfe ? " - Doc " + baseInfo.nfe : ""}`;
  } else if (baseInfo.nfe) {
    baseInfo.descricao = `Pagamento Doc ${baseInfo.nfe}`;
  }
  enriquecerCamposEstruturadosPdf(baseInfo, texto, fileName);
}
async function extrairDadosArquivo(file) {
  const b64 = await fileParaBase64(file);
  const ext = file.name.split(".").pop().toLowerCase();
  const isImg = ["jpg", "jpeg", "png", "webp", "bmp"].includes(ext);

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
    qtd_boletos_doc: 1,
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
    if (vNF) baseInfo.valor = normalizarMoedaBr(vNF);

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
    let textoPdf = await extrairTextoPdfNativo(buffer);
    if (!textoPdfEhLegivel(textoPdf)) {
      const textoOcrPdf = await extrairTextoPdfViaOCR(b64, file.name, buffer);
      if (textoOcrPdf) textoPdf = textoOcrPdf;
    }
    baseInfo.textoBruto = textoPdf;
    preencherCamposPorTextoExtraido(baseInfo, textoPdf, file.name);
  } else if (isImg) {
    const textoOcr = await extrairTextoImagemOCR(b64, baseInfo.mime, file.name);
    baseInfo.textoBruto = textoOcr;
    preencherCamposPorTextoExtraido(baseInfo, textoOcr, file.name);
  }

  if (baseInfo.cnpj_emit && baseInfo.cnpj_emit.length === 14 && !CNPJS_PROPRIOS.includes(baseInfo.cnpj_emit)) {
    const razaoOficial = await consultarRazaoSocialPorCnpj(baseInfo.cnpj_emit);
    if (razaoOficial && !ehFornecedorInvalido(razaoOficial)) {
      baseInfo.fornecedor = razaoOficial;
    } else if (baseInfo.fornecedor) {
      salvarFornecedorNoCache(baseInfo.cnpj_emit, baseInfo.fornecedor);
    }
  }

  if (baseInfo.fornecedor) {
    baseInfo.descricao = `Pagamento ${baseInfo.fornecedor}${baseInfo.nfe ? " - Doc " + baseInfo.nfe : ""}`;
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
    nfe: overrides.nfe || "",
    fornecedor: overrides.fornecedor || "",
    cnpj_emit: overrides.cnpj_emit || "",
    valor: moedaBrParaNumero(overrides.valor) > 0 ? overrides.valor : "",
    vencimento: overrides.vencimento || "",
    vencimento_auto_48h: Boolean(overrides.vencimento_auto_48h),
    data_emissao: overrides.data_emissao || "",
    mes_referencia: overrides.mes_referencia || "",
    linha_digitavel: overrides.linha_digitavel || "",
    descricao: overrides.descricao || "",
    parcelas: calcularParcelasAutomatico(listaItens),
    rateio: overrides.rateio || configMaquinaAtual.rateio || "Não",
    rateio_destino: overrides.rateio_destino || configMaquinaAtual.rateioDestino || "",
    conta_contabil: overrides.conta_contabil ?? configMaquinaAtual.conta ?? "",
    banco_pagamento: overrides.banco_pagamento ?? configMaquinaAtual.banco ?? "",
    numero_chamado: overrides.numero_chamado || "",
    dados_pagamento: overrides.dados_pagamento || "",
    anexos: []
  };

const ordenados = [...listaItens].sort((a, b) => {
    const peso = { NFE: 1, NFSE: 1, BOLETO: 2, ORÇAMENTO: 3, "EMAIL DE AUTORIZAÇÃO": 4, "COMPROVANTE DE PAGAMENTO": 5, OUTROS: 6 };
    return (peso[a.destino] || 9) - (peso[b.destino] || 9);
  });

  const docsFiscais = ordenados.filter((it) => it.destino === "NFE" || it.destino === "NFSE");
  const docsBoletos = ordenados.filter((it) => it.destino === "BOLETO");
  const fontesPrincipais = [...docsFiscais, ...docsBoletos];
  const fontesFornecedor = fontesPrincipais.length > 0 ? fontesPrincipais : ordenados;

  // 1. Fornecedor, CNPJ e Numero da Nota: prioridade exclusiva para Nota Fiscal e Boleto
  for (const it of fontesFornecedor) {
    const fornecedorLimpo = limparNomeFornecedor(it.fornecedor || "");
    if (!proc.fornecedor && fornecedorLimpo && !ehFornecedorInvalido(fornecedorLimpo)) {
      proc.fornecedor = fornecedorLimpo;
    }
    if (!proc.cnpj_emit && it.cnpj_emit && !CNPJS_PROPRIOS.includes(it.cnpj_emit)) {
      proc.cnpj_emit = it.cnpj_emit;
    }
    if (!proc.nfe && it.nfe) proc.nfe = it.nfe;
    if (!proc.data_emissao && it.data_emissao) proc.data_emissao = it.data_emissao;
  }

  // 2. Vencimento e Linha Digitavel: prioridade para Boleto
  const fontesVencimento = docsBoletos.length > 0 ? docsBoletos : fontesFornecedor;
  for (const it of fontesVencimento) {
    if (it.linha_digitavel && !proc.linha_digitavel) proc.linha_digitavel = it.linha_digitavel;
    if (it.vencimento && (!proc.vencimento || (proc.vencimento_auto_48h && !it.vencimento_auto_48h))) {
      proc.vencimento = it.vencimento;
      proc.vencimento_auto_48h = Boolean(it.vencimento_auto_48h);
    }
  }

  // 3. Valor: prioriza Boleto ou Nota Fiscal (ignora OUTROS/Orcamento quando houver Nota/Boleto)
  const fontesValor = [...docsBoletos, ...docsFiscais];
  const listaBuscaValor = fontesValor.length > 0 ? fontesValor : ordenados;
  for (const it of listaBuscaValor) {
    if (it.valor && moedaBrParaNumero(it.valor) > 0 && moedaBrParaNumero(proc.valor) <= 0) {
      proc.valor = it.valor;
      break;
    }
  }

  // 4. Anexa todos os arquivos ao processo
  for (const it of ordenados) {
    if (it.mes_referencia && !proc.mes_referencia) proc.mes_referencia = it.mes_referencia;
    if (it.descricao && !proc.descricao) proc.descricao = it.descricao;
    proc.anexos.push({
      id: it.id,
      nome: it.nome,
      mime: it.mime,
      base64: it.base64,
      destino: it.destino,
      ext: it.ext,
      qtd_boletos_doc: it.qtd_boletos_doc || 1,
      parcelas: it.parcelas || "1"
    });
  }
if (!proc.fornecedor && proc.cnpj_emit && cacheFornecedoresLocal[proc.cnpj_emit]) {
    proc.fornecedor = cacheFornecedoresLocal[proc.cnpj_emit];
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

function ocultarCamposSuperioresRedundantes() {
  const idsParaOcultar = [
    "parcelas_input",
    "rateio_select",
    "boxRateioDestino",
    "valor_manual_input",
    "conta_input",
    "banco_input",
    "chamado_input",
    "dados_pag_input"
  ];
  idsParaOcultar.forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const details = el.closest("details");
    if (details) {
      details.style.display = "none";
      return;
    }
    const row = el.closest(".row, .grid, .campo-duplo");
    if (row && !row.querySelector("#fluxo_select, #subgrupo_select, #empresa_select, #tipo_pagamento_select")) {
      row.style.display = "none";
      return;
    }
    const campo = el.closest(".campo, .form-group") || el.parentElement;
    if (campo && !campo.querySelector("#fluxo_select, #subgrupo_select, #empresa_select, #tipo_pagamento_select")) {
      campo.style.display = "none";
    }
  });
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
    const sugeridoPorAnexo =
      arquivosCarregados.length > 0
        ? sugerirTipoDocumentoPortal({ fluxo, subgrupo, anexos: arquivosCarregados }, subgrupo)
        : "";
    const escolhido = valoresSalvos.tipoDocumento || perfil.tipoDocPadrao || sugeridoPorAnexo || "";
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

  atualizarVisibilidadeTipoPagamento(fluxo, subgrupo, selTipoDoc?.value || perfil.tipoDocPadrao || "");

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
    titulo.textContent = "Respostas Obrigatorias do Usuario (Nao Extraidas do Anexo)";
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

function aplicarEdicaoDiretaNoProcessoAtual(campo, valor) {
  const p = processosFila[indiceAtual];
  if (!p) return;

  if (campo === "fornecedor") {
    p.fornecedor = valor.trim();
    if (p.cnpj_emit && p.fornecedor) salvarFornecedorNoCache(p.cnpj_emit, p.fornecedor);
  } else if (campo === "cnpj_emit") {
    p.cnpj_emit = valor.replace(/\D/g, "");
  } else if (campo === "nfe") {
    p.nfe = valor.trim();
  } else if (campo === "valor") {
    p.valor = normalizarMoedaBr(valor) || valor.trim();
  } else if (campo === "vencimento") {
    p.vencimento = normalizarDataBr(valor) || valor.trim();
    p.vencimento_auto_48h = false;
  } else if (campo === "rateio") {
    p.rateio = valor;
  } else if (campo === "rateio_destino") {
    p.rateio_destino = valor.trim();
  } else if (campo === "conta_contabil") {
    p.conta_contabil = valor.trim();
  } else if (campo === "banco_pagamento") {
    p.banco_pagamento = valor.trim();
  } else if (campo === "numero_chamado") {
    p.numero_chamado = valor.trim();
  } else if (campo === "dados_pagamento") {
    p.dados_pagamento = valor.trim();
  }

  (p.anexos || []).forEach((an) => {
    const arq = arquivosCarregados.find((a) => a.id === an.id);
    if (!arq) return;
    if (campo === "fornecedor") arq.fornecedor = p.fornecedor;
    if (campo === "cnpj_emit") arq.cnpj_emit = p.cnpj_emit;
    if (campo === "nfe") arq.nfe = p.nfe;
    if (campo === "valor") arq.valor = p.valor;
    if (campo === "vencimento") {
      arq.vencimento = p.vencimento;
      arq.vencimento_auto_48h = false;
    }
  });

  if (p.fornecedor) {
    p.descricao = `Pagamento ${p.fornecedor}${p.nfe ? " - Doc " + p.nfe : ""}`;
  }
  p._editadoManual = true;
  salvarRascunhoSessao();
}

function escHtmlAttr(v) {
  return String(v || "").replace(/"/g, "&quot;");
}
function parseMoedaBrFloat(valorStr) {
  const limpo = String(valorStr || "").replace(/[^\d,.-]/g, "").replace(/\./g, "").replace(",", ".");
  const num = parseFloat(limpo);
  return Number.isFinite(num) ? num : 0;
}
function validarProcessoAntesDeLancar(p) {
  const erros = [];
  if (!p) return ["Nenhum processo selecionado na fila."];

  const forn = String(p.fornecedor || "").trim();
  if (!forn || forn.length < 3 || /^\d{2}\/\d{2}\/\d{4}$/.test(forn)) {
    erros.push("Fornecedor ausente ou invalido.");
  }

  const cnpj = String(p.cnpj_emit || "").replace(/\D/g, "");
  if (cnpj.length !== 14 || !validarDigitosCnpj(cnpj) || cnpj === obterCnpjEmpresaAtiva()) {
    erros.push("CNPJ do fornecedor/prestador invalido ou igual ao da filial de destino.");
  }

  if (parseMoedaBrFloat(p.valor) <= 0) {
    erros.push("Valor do documento deve ser maior que R$ 0,00.");
  }

  const venc = String(p.vencimento || "").trim();
  if (!/^\d{2}\/\d{2}\/\d{4}$/.test(venc)) {
    erros.push("Vencimento invalido (use DD/MM/AAAA).");
  }

  return erros;
}

// Intercepta o clique no botao Iniciar Lancamento antes do disparo em segundo plano
document.addEventListener(
  "click",
  (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    if (!/iniciar\s+lan[çc]amento/i.test(btn.textContent || "")) return;

    for (let i = 0; i < processosFila.length; i++) {
      auditarEConsolidarProcesso(processosFila[i]);
      const erros = validarProcessoAntesDeLancar(processosFila[i]);
      if (erros.length > 0) {
        e.preventDefault();
        e.stopImmediatePropagation();
        indiceAtual = i;
        atualizarCardExecucao();
        addLog(`BLOQUEIO DE SEGURANCA (Proc ${i + 1}): ${erros.join(" | ")}`);
        return;
      }
    }
  },
  true
);
function auditarEConsolidarProcesso(p) {
  if (!p || !Array.isArray(p.anexos) || p.anexos.length === 0) return;

  const cnpjFilialAtiva = obterCnpjEmpresaAtiva();
  const alertas = [];

  // Peso de confiabilidade para dados fiscais (XML > NFSE > BOLETO > OUTROS)
  const pesoFiscal = (a) => {
    if (a.ext === "xml") return 4;
    if (a.destino === "NFSE") return 3;
    if (a.destino === "BOLETO") return 2;
    return 1;
  };

  // Peso de confiabilidade para vencimento e cobranca (BOLETO > XML com duplicata > NFSE > 48h)
  const pesoFinanceiro = (a) => {
    if (a.destino === "BOLETO" && a.vencimento && !a.vencimento_auto_48h) return 4;
    if (a.ext === "xml" && a.vencimento && !a.vencimento_auto_48h) return 3;
    if (a.destino === "NFSE" && a.vencimento && !a.vencimento_auto_48h) return 2;
    return 1;
  };

  const ordenadosFiscais = [...p.anexos].sort((a, b) => pesoFiscal(b) - pesoFiscal(a));
  const ordenadosFinanceiros = [...p.anexos].sort((a, b) => pesoFinanceiro(b) - pesoFinanceiro(a));

  if (!p._editadoManual) {
    // 1. Consolida CNPJ e Fornecedor pela fonte fiscal mais confiavel
    const comCnpj = ordenadosFiscais.find(
      (a) => a.cnpj_emit && a.cnpj_emit !== cnpjFilialAtiva && validarDigitosCnpj(a.cnpj_emit)
    );
    if (comCnpj) {
      p.cnpj_emit = comCnpj.cnpj_emit;
    }

    const comFornecedor = ordenadosFiscais.find((a) => a.fornecedor && a.fornecedor.length >= 4);
    if (p.cnpj_emit && FORNECEDORES_FIXOS[p.cnpj_emit]) {
      p.fornecedor = FORNECEDORES_FIXOS[p.cnpj_emit];
    } else if (comFornecedor) {
      p.fornecedor = comFornecedor.fornecedor;
    }

    // 2. Consolida Numero da NF/Doc (ignora ruido de 1-2 digitos se houver numero real)
    const comNf =
      ordenadosFiscais.find((a) => a.nfe && String(a.nfe).length >= 3) ||
      ordenadosFiscais.find((a) => a.nfe);
    if (comNf) p.nfe = comNf.nfe;

    // 3. Consolida Valor pela fonte fiscal
    const comValor = ordenadosFiscais.find((a) => parseMoedaBrFloat(a.valor) > 0);
    if (comValor) p.valor = comValor.valor;

    // 4. Consolida Vencimento, Linha Digitavel e Parcelas pelo Boleto/Duplicata
    const comVenc = ordenadosFinanceiros.find((a) => a.vencimento);
    if (comVenc) {
      p.vencimento = comVenc.vencimento;
      p.vencimento_auto_48h = Boolean(comVenc.vencimento_auto_48h);
    }

    const comLinha = ordenadosFinanceiros.find((a) => a.linha_digitavel);
    if (comLinha) p.linha_digitavel = comLinha.linha_digitavel;

    const comParcelas = ordenadosFinanceiros.find((a) => parseInt(a.parcelas, 10) > 1);
    if (comParcelas) p.parcelas = comParcelas.parcelas;
  }

  // 5. Auditoria cruzada de divergencias entre anexos
  const valoresUnicos = [];
  p.anexos.forEach((a) => {
    const v = parseMoedaBrFloat(a.valor);
    if (v > 0 && !valoresUnicos.some((existente) => Math.abs(existente.val - v) <= 0.05)) {
      valoresUnicos.push({ nome: a.nome, val: v, fmt: a.valor });
    }
  });
  if (valoresUnicos.length > 1) {
    alertas.push(
      `Divergencia de valor entre anexos: ${valoresUnicos.map((x) => `${x.nome} (R$ ${x.fmt})`).join(" vs ")}.`
    );
  }

  const osEncontradas = new Set();
  p.anexos.forEach((a) => {
    const matches = String(a.textoBruto || "").matchAll(/(?:O\.?S\.?|Ordem\s+de\s+Servi[çc]o)\s*(?:n[º°o]?|:)?\s*(\d{4,10})/gi);
    for (const m of matches) osEncontradas.add(m[1]);
  });
  if (osEncontradas.size > 1) {
    alertas.push(`Multiplas O.S. detectadas nos anexos (${Array.from(osEncontradas).join(", ")}). Confira antes de enviar.`);
  }

  const temBoleto = p.anexos.some((a) => a.destino === "BOLETO");
  if (temBoleto && !p.linha_digitavel) {
    alertas.push("Boleto anexado sem linha digitavel reconhecida; confira o vencimento.");
  }

  p.alertasAuditoria = alertas;
}
function atualizarCardExecucao() {
  const cardExec = document.getElementById("cardExecucao");
  if (!processosFila.length) {
    cardExec.style.display = "none";
    return;
  }

  // Exibe imediatamente o card e o botao Iniciar Lancamento
  cardExec.style.display = "block";

  if (indiceAtual >= processosFila.length) indiceAtual = processosFila.length - 1;
  if (indiceAtual < 0) indiceAtual = 0;

  const p = processosFila[indiceAtual];
  auditarEConsolidarProcesso(p);
  p.parcelas = calcularParcelasAutomatico(p.anexos);

  const fluxoAtual = p.fluxo || document.getElementById("fluzo_select")?.value || "";
  const subgrupoAtual = p.subgrupo || obterSubgrupoSelecionado() || "";
  const perfilAtual = obterPerfilContexto(fluxoAtual, subgrupoAtual) || {};
  const tipoDocAtual = obterTipoDocumentoSelecionado({ ...p, fluxo: fluxoAtual, subgrupo: subgrupoAtual });
  const exigeTipoPag = processoExigeTipoPagamento(fluxoAtual, subgrupoAtual, tipoDocAtual);
  const ocultarParcelasVenc = Boolean(perfilAtual.ocultarParcelasEVencimento);
  const regraDoc = perfilAtual.regrasPorTipoDoc?.[tipoDocAtual] || null;
  const tipoPagResolvido = exigeTipoPag
    ? resolverTipoPagamentoAutomatico({ ...p, fluxo: fluxoAtual, subgrupo: subgrupoAtual, tipoDoc: tipoDocAtual })
    : "";

  // Regra exclusiva: PEÇAS - GESTÃO DE PROCESSOS + PECAS DE FABRICAS = vencimento hoje + 3 meses
  if (
    fluxoAtual.trim().toUpperCase() === "PEÇAS - GESTÃO DE PROCESSOS" &&
    subgrupoAtual.trim().toUpperCase() === "PECAS DE FABRICAS"
  ) {
    const hoje = new Date();
    const diaOrig = hoje.getDate();
    const alvo = new Date(hoje.getFullYear(), hoje.getMonth() + 3, 1);
    const ultimoDia = new Date(alvo.getFullYear(), alvo.getMonth() + 1, 0).getDate();
    alvo.setDate(Math.min(diaOrig, ultimoDia));
    const venc3m = `${String(alvo.getDate()).padStart(2, "0")}/${String(alvo.getMonth() + 1).padStart(2, "0")}/${alvo.getFullYear()}`;
    p.vencimento = venc3m;
    p.vencimento_auto_48h = false;
  }

  atualizarVisibilidadeTipoPagamento(fluxoAtual, subgrupoAtual, tipoDocAtual);

  const tagPrazo = p.vencimento_auto_48h ? " (48h uteis)" : "";
  const prevAtuais = { ...(p.perguntas_previas || {}), ...lerValoresPerguntasPreviasAtuais() };
  const vencAtual = prevAtuais.vencimento || p.vencimento || "";
  const rateioAtual = p.rateio || "Não";
  const temOpcionaisPreenchidos = Boolean(p.conta_contabil || p.banco_pagamento || p.numero_chamado);

  cardExec.style.display = "block";
  document.getElementById("contador").innerText = `${indiceAtual + 1}/${processosFila.length}`;
  document.getElementById("navProcessos").style.display = processosFila.length > 1 ? "flex" : "none";
let boxAlerta = document.getElementById("boxAlertaAuditoria");
  if (!boxAlerta) {
    boxAlerta = document.createElement("div");
    boxAlerta.id = "boxAlertaAuditoria";
    boxAlerta.style.cssText =
      "margin:6px 0;padding:8px;border-radius:6px;background:#fef3c7;border:1px solid #f59e0b;color:#92400e;font-size:11px;line-height:1.35;";
    cardExec.insertBefore(boxAlerta, cardExec.firstChild);
  }
  const errosTrava = validarProcessoAntesDeLancar(p);
  const todosAvisos = [
    ...(p.alertasAuditoria || []).map((a) => `⚠️ ${a}`),
    ...errosTrava.map((e) => `🛑 ${e}`)
  ];
  if (todosAvisos.length > 0) {
    boxAlerta.style.display = "block";
    boxAlerta.innerHTML = todosAvisos.join("<br>");
  } else {
    boxAlerta.style.display = "none";
  }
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

  const linhaTipoPagHtml = exigeTipoPag
    ? `<strong>Tipo Pagamento:</strong> ${tipoPagResolvido || "Nao selecionado"} | `
    : "";

  const textoSubgrupoResumo = subgrupoAtual || (fluxoAtual in SUBGRUPOS_POR_FLUXO && SUBGRUPOS_POR_FLUXO[fluxoAtual].length === 0 ? "Direto (sem subgrupo)" : "Nao selecionado");
  const infoRegraHtml = regraDoc
    ? `<div style="margin:4px 0;padding:4px 6px;border-radius:4px;background:#ecfdf5;border:1px solid #10b981;color:#065f46;font-size:11px">
         <strong>Regra do Portal (${tipoDocAtual}):</strong> ${regraDoc.aprovadores} aprovador(es) | Até ${regraDoc.maxAnexos} anexo(s)
       </div>`
    : "";

  const campoVencimentoHtml = ocultarParcelasVenc
    ? `<div>
        <label style="font-size:10px;font-weight:700;color:#64748b;display:block;margin-bottom:2px">Vencimento / Parcelas</label>
        <input type="text" value="Ocultos no portal (Cobrança)" disabled style="width:100%;box-sizing:border-box;padding:4px 6px;font-size:11px;border:1px solid #cbd5e1;border-radius:4px;background:#e2e8f0;color:#475569" />
      </div>`
    : `<div>
        <label style="font-size:10px;font-weight:700;color:#334155;display:block;margin-bottom:2px">Vencimento${tagPrazo}</label>
        <input type="text" id="edit_proc_vencimento" value="${escHtmlAttr(vencAtual)}" placeholder="dd/mm/aaaa" style="width:100%;box-sizing:border-box;padding:4px 6px;font-size:11px;border:1px solid #94a3b8;border-radius:4px" />
      </div>`;

  const boxResumo = document.getElementById("resumoProcesso");
  boxResumo.innerHTML = `
    <strong>Destino (Depto/Fluxo):</strong> ${fluxoAtual}<br/>
    <strong>Subgrupo:</strong> ${textoSubgrupoResumo}<br/>
    <strong>Tipo de Documento:</strong> ${tipoDocAtual || "Nao selecionado"}<br/>
    ${infoRegraHtml}
    ${resumoPrevias ? `<strong>Respostas do Usuario:</strong> ${resumoPrevias}<br/>` : ""}
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:7px 0;padding:7px;background:#f8fafc;border:1px solid #cbd5e1;border-radius:6px">
      <div style="grid-column:1 / -1">
        <label style="font-size:10px;font-weight:700;color:#334155;display:block;margin-bottom:2px">Fornecedor (Lido do Anexo)</label>
        <input type="text" id="edit_proc_fornecedor" value="${escHtmlAttr(p.fornecedor)}" placeholder="Extraido do documento ou CNPJ" style="width:100%;box-sizing:border-box;padding:4px 6px;font-size:11px;border:1px solid #94a3b8;border-radius:4px" />
      </div>
      <div>
        <label style="font-size:10px;font-weight:700;color:#334155;display:block;margin-bottom:2px">CNPJ / CPF (Lido do Anexo)</label>
        <input type="text" id="edit_proc_cnpj" value="${escHtmlAttr(p.cnpj_emit)}" placeholder="00000000000000" style="width:100%;box-sizing:border-box;padding:4px 6px;font-size:11px;border:1px solid #94a3b8;border-radius:4px" />
      </div>
      <div>
        <label style="font-size:10px;font-weight:700;color:#334155;display:block;margin-bottom:2px">NF / Doc (Lido do Anexo)</label>
        <input type="text" id="edit_proc_nfe" value="${escHtmlAttr(p.nfe)}" placeholder="Numero NF/Doc" style="width:100%;box-sizing:border-box;padding:4px 6px;font-size:11px;border:1px solid #94a3b8;border-radius:4px" />
      </div>
      <div>
        <label style="font-size:10px;font-weight:700;color:#334155;display:block;margin-bottom:2px">Valor* (R$ - Lido do Anexo)</label>
        <input type="text" id="edit_proc_valor" value="${escHtmlAttr(p.valor)}" placeholder="0,00" style="width:100%;box-sizing:border-box;padding:4px 6px;font-size:11px;border:1px solid #94a3b8;border-radius:4px" />
      </div>
      ${campoVencimentoHtml}
      <div style="grid-column:1 / -1">
        <label style="font-size:10px;font-weight:700;color:#334155;display:block;margin-bottom:2px">Rateio</label>
        <select id="edit_proc_rateio" style="width:100%;box-sizing:border-box;padding:4px 6px;font-size:11px;border:1px solid #94a3b8;border-radius:4px;background:#fff">
          <option value="Não" ${rateioAtual !== "Sim" ? "selected" : ""}>Não</option>
          <option value="Sim" ${rateioAtual === "Sim" ? "selected" : ""}>Sim</option>
        </select>
      </div>
      <div id="box_edit_rateio_destino" style="grid-column:1 / -1;display:${rateioAtual === "Sim" ? "block" : "none"}">
        <label style="font-size:10px;font-weight:700;color:#334155;display:block;margin-bottom:2px">Para onde vai o Rateio?*</label>
        <input type="text" id="edit_proc_rateio_destino" value="${escHtmlAttr(p.rateio_destino)}" placeholder="Informe o centro de custo / filial" style="width:100%;box-sizing:border-box;padding:4px 6px;font-size:11px;border:1px solid #94a3b8;border-radius:4px" />
      </div>
      <details style="grid-column:1 / -1;margin-top:2px" ${temOpcionaisPreenchidos ? "open" : ""}>
        <summary style="cursor:pointer;font-size:10px;font-weight:700;color:#0369a1;user-select:none">+ Campos Opcionais (Conta, Banco, Chamado, Pagamento)</summary>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-top:5px">
          <div>
            <label style="font-size:10px;font-weight:700;color:#334155;display:block;margin-bottom:2px">Conta Contábil</label>
            <input type="text" id="edit_proc_conta" value="${escHtmlAttr(p.conta_contabil)}" placeholder="Opcional" style="width:100%;box-sizing:border-box;padding:4px 6px;font-size:11px;border:1px solid #94a3b8;border-radius:4px" />
          </div>
          <div>
            <label style="font-size:10px;font-weight:700;color:#334155;display:block;margin-bottom:2px">Banco Pagamento</label>
            <input type="text" id="edit_proc_banco" value="${escHtmlAttr(p.banco_pagamento)}" placeholder="Opcional" style="width:100%;box-sizing:border-box;padding:4px 6px;font-size:11px;border:1px solid #94a3b8;border-radius:4px" />
          </div>
          <div>
            <label style="font-size:10px;font-weight:700;color:#334155;display:block;margin-bottom:2px">Nº do Chamado</label>
            <input type="text" id="edit_proc_chamado" value="${escHtmlAttr(p.numero_chamado)}" placeholder="Opcional" style="width:100%;box-sizing:border-box;padding:4px 6px;font-size:11px;border:1px solid #94a3b8;border-radius:4px" />
          </div>
          <div>
            <label style="font-size:10px;font-weight:700;color:#334155;display:block;margin-bottom:2px">Dados p/ Pagamento</label>
            <input type="text" id="edit_proc_dados_pag" value="${escHtmlAttr(p.dados_pagamento)}" placeholder="Auto: Boleto / Anexo" style="width:100%;box-sizing:border-box;padding:4px 6px;font-size:11px;border:1px solid #94a3b8;border-radius:4px" />
          </div>
        </div>
      </details>
    </div>
    ${linhaTipoPagHtml}${ocultarParcelasVenc ? "<strong>Parcelas:</strong> Oculto no portal" : `<strong>Parcelas:</strong> ${p.parcelas}`}<br/>
    <strong>Arquivos deste processo (${p.anexos.length}):</strong><br/>
    ${anexosDetalhados || "-"}
    ${processosFila.length > 1 ? `<hr style="border:0;border-top:1px solid #334155;margin:6px 0"/><strong>Ordem de Lancamento (${processosFila.length}):</strong>${resumoProcessosLote}` : ""}
  `;

  boxResumo.querySelector("#edit_proc_fornecedor")?.addEventListener("input", (e) => {
    aplicarEdicaoDiretaNoProcessoAtual("fornecedor", e.target.value);
  });

  boxResumo.querySelector("#edit_proc_cnpj")?.addEventListener("input", (e) => {
    aplicarEdicaoDiretaNoProcessoAtual("cnpj_emit", e.target.value);
  });

  boxResumo.querySelector("#edit_proc_cnpj")?.addEventListener("blur", async (e) => {
    const cnpjDig = e.target.value.replace(/\D/g, "");
    if (cnpjDig.length === 14 && !CNPJS_PROPRIOS.includes(cnpjDig)) {
      const razao = await consultarRazaoSocialPorCnpj(cnpjDig);
      if (razao) {
        aplicarEdicaoDiretaNoProcessoAtual("fornecedor", razao);
        const inpForn = boxResumo.querySelector("#edit_proc_fornecedor");
        if (inpForn) inpForn.value = razao;
      }
    }
  });

  boxResumo.querySelector("#edit_proc_nfe")?.addEventListener("input", (e) => {
    aplicarEdicaoDiretaNoProcessoAtual("nfe", e.target.value);
  });

  boxResumo.querySelector("#edit_proc_valor")?.addEventListener("input", (e) => {
    aplicarEdicaoDiretaNoProcessoAtual("valor", e.target.value);
  });

  boxResumo.querySelector("#edit_proc_vencimento")?.addEventListener("input", (e) => {
    aplicarEdicaoDiretaNoProcessoAtual("vencimento", e.target.value);
  });

  boxResumo.querySelector("#edit_proc_rateio")?.addEventListener("change", (e) => {
    aplicarEdicaoDiretaNoProcessoAtual("rateio", e.target.value);
    const boxDest = boxResumo.querySelector("#box_edit_rateio_destino");
    if (boxDest) {
      boxDest.style.display = e.target.value === "Sim" ? "block" : "none";
      if (e.target.value === "Sim") boxResumo.querySelector("#edit_proc_rateio_destino")?.focus();
    }
  });

  boxResumo.querySelector("#edit_proc_rateio_destino")?.addEventListener("input", (e) => {
    aplicarEdicaoDiretaNoProcessoAtual("rateio_destino", e.target.value);
  });

  boxResumo.querySelector("#edit_proc_conta")?.addEventListener("input", (e) => {
    aplicarEdicaoDiretaNoProcessoAtual("conta_contabil", e.target.value);
  });

  boxResumo.querySelector("#edit_proc_banco")?.addEventListener("input", (e) => {
    aplicarEdicaoDiretaNoProcessoAtual("banco_pagamento", e.target.value);
  });

  boxResumo.querySelector("#edit_proc_chamado")?.addEventListener("input", (e) => {
    aplicarEdicaoDiretaNoProcessoAtual("numero_chamado", e.target.value);
  });

  boxResumo.querySelector("#edit_proc_dados_pag")?.addEventListener("input", (e) => {
    aplicarEdicaoDiretaNoProcessoAtual("dados_pagamento", e.target.value);
  });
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
    tipo_documento_portal: obterTipoDocumentoSelecionado({ fluxo: fluxoEscolhido, anexos: selecionados }, subgrupoEscolhido),
    perguntas_previas: respostasPrevias,
    stop_after_fields: perfil.stopAfterFields
  });

  processosFila.push(novoProc);
  indiceAtual = processosFila.length - 1;
  arquivosMarcadosLote.clear();
  renderizarTriagem();
  atualizarCardExecucao();
  salvarRascunhoSessao();
  addLog(`Na fila [${processosFila.length}]: ${fluxoEscolhido} — ${novoProc.fornecedor || "Sem fornecedor"} (${selecionados.length} arquivo(s), ${novoProc.parcelas} parcela(s)).`);
}

function autoAgruparLotePorSetorENota() {
  if (!arquivosCarregados.length) return;

  const gruposMap = new Map();
  arquivosCarregados.forEach((arq, idx) => {
    const n = (arq.nome || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    const t = (arq.textoBruto || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    const combinado = `${n} ${t}`;

    let fluxoSugerido = document.getElementById("fluxo_select")?.value || "ADMINISTRAÇÃO - GESTÃO DE PAGAMENTOS";
    if (combinado.includes("cobranca") || combinado.includes("acerto de contas") || combinado.includes("autorizacao de desconto")) {
      fluxoSugerido = "COBRANÇA - GESTÃO DE PROCESSOS";
    } else if (combinado.includes("seminovos")) {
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
  const tipoDocAtual = obterTipoDocumentoSelecionado(
    { fluxo: fluxoAtual, subgrupo: subgrupoAtual, anexos: arquivosCarregados },
    subgrupoAtual
  );
  const prevAtuais = lerValoresPerguntasPreviasAtuais();

  atualizarVisibilidadeTipoPagamento(fluxoAtual, subgrupoAtual, tipoDocAtual);

  if (!arquivosCarregados.length) {
    processosFila = [];
    atualizarCardExecucao();
    salvarRascunhoSessao();
    return;
  }

  if (modoAgrupamento === "unico") {
    const anterior = processosFila[0] || {};
    processosFila = [
      consolidarGrupo(arquivosCarregados, {
        id: anterior.id,
        fluxo: fluxoAtual,
        subgrupo: subgrupoAtual,
        tipo_documento_portal: tipoDocAtual,
        perguntas_previas: prevAtuais,
        stop_after_fields: perfil.stopAfterFields,
        fornecedor: anterior.fornecedor || "",
        cnpj_emit: anterior.cnpj_emit || "",
        nfe: anterior.nfe || "",
        valor: anterior.valor || "",
        vencimento: anterior.vencimento || "",
        vencimento_auto_48h: anterior.vencimento_auto_48h,
        rateio: anterior.rateio || configMaquinaAtual.rateio || "Não",
        rateio_destino: anterior.rateio_destino ?? configMaquinaAtual.rateioDestino ?? "",
        conta_contabil: anterior.conta_contabil ?? configMaquinaAtual.conta ?? "",
        banco_pagamento: anterior.banco_pagamento ?? configMaquinaAtual.banco ?? "",
        numero_chamado: anterior.numero_chamado || "",
        dados_pagamento: anterior.dados_pagamento || ""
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
        const subgrupoItem = ehAtual ? subgrupoAtual : (p.subgrupo || "");
        const perfilItem = obterPerfilContexto(fluxoItem, subgrupoItem);

        return consolidarGrupo(itensAtualizados, {
          id: p.id,
          fluxo: fluxoItem,
          subgrupo: subgrupoItem,
          tipo_documento_portal: ehAtual
            ? tipoDocAtual
            : (p.tipo_documento_portal || sugerirTipoDocumentoPortal({ ...p, fluxo: fluxoItem, subgrupo: subgrupoItem }, subgrupoItem)),
          perguntas_previas: ehAtual ? { ...(p.perguntas_previas || {}), ...prevAtuais } : (p.perguntas_previas || {}),
          stop_after_fields: perfilItem.stopAfterFields,
          fornecedor: p.fornecedor || "",
          cnpj_emit: p.cnpj_emit || "",
          nfe: p.nfe || "",
          valor: p.valor || "",
          vencimento: p.vencimento || "",
          vencimento_auto_48h: p.vencimento_auto_48h,
          rateio: p.rateio || "Não",
          rateio_destino: p.rateio_destino || "",
          conta_contabil: p.conta_contabil || "",
          banco_pagamento: p.banco_pagamento || "",
          numero_chamado: p.numero_chamado || "",
          dados_pagamento: p.dados_pagamento || ""
        });
      })
      .filter(Boolean);
  }

  atualizarCardExecucao();
  salvarRascunhoSessao();
}

function reconstruirFila() {
  sincronizarFilaAutomaticamente();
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
  for (let i = 0; i < files.length; i++) {
    if (i > 0) await dormir(1000);
    const f = files[i];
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
  if (modoAgrupamento === "unico") {
    processosFila = [];
  }
  renderizarPerguntasETipoDocPorContexto(
    document.getElementById("fluxo_select")?.value || "",
    obterSubgrupoSelecionado()
  );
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

function iniciarPainel() {
  ocultarCamposSuperioresRedundantes();

  const fluxoSel = document.getElementById("fluxo_select");
  const subgrupoSel = document.getElementById("subgrupo_select");
  const subgrupoCustomInput = document.getElementById("subgrupo_custom");
  const tipoDocDisplay = document.getElementById("tipo_documento_display");
  const tipoDocSel = document.getElementById("tipo_documento_select");
  const tipoPagSel = document.getElementById("tipo_pagamento_select");

  fluxoSel.innerHTML = `<option value="">-- Selecione o Departamento / Fluxo --</option>`;
  Object.entries(DEPARTAMENTOS_FLUXOS).forEach(([depto, listaFluxos]) => {
    const grp = document.createElement("optgroup");
    grp.label = depto;
    listaFluxos.forEach((f) => {
      const opt = document.createElement("option");
      opt.value = f;
      opt.textContent = f;
      grp.appendChild(opt);
    });
    fluxoSel.appendChild(grp);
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
    const temEntradaNoMapa = Object.prototype.hasOwnProperty.call(SUBGRUPOS_POR_FLUXO, fluxoEscolhido);
    const lista = temEntradaNoMapa ? SUBGRUPOS_POR_FLUXO[fluxoEscolhido] : [];

    if (!fluxoEscolhido) {
      subgrupoSel.innerHTML = `<option value="">-- Selecione primeiro o Departamento / Fluxo --</option>`;
      subgrupoSel.disabled = true;
      subgrupoCustomInput.style.display = "none";
      subgrupoCustomInput.value = "";
      renderizarPerguntasETipoDocPorContexto("", "", valoresSalvos);
      return;
    }

    subgrupoSel.disabled = false;

    if (temEntradaNoMapa && lista.length === 0) {
      subgrupoSel.innerHTML = `<option value="">-- Fluxo direto (sem subgrupo no portal) --</option>`;
    } else if (!temEntradaNoMapa) {
      subgrupoSel.innerHTML = `<option value="">-- Sem subgrupos mapeados neste fluxo (0) --</option>`;
    } else {
      subgrupoSel.innerHTML = `<option value="">-- Selecione o Subgrupo (${lista.length}) --</option>`;
    }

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
    renderizarPerguntasETipoDocPorContexto(fluxoSel.value, obterSubgrupoSelecionado());
    sincronizarFilaAutomaticamente();
  });

  tipoPagSel?.addEventListener("change", () => {
    sincronizarFilaAutomaticamente();
  });

  fluxoSel.addEventListener("change", () => {
    atualizarSubgruposPorFluxo(fluxoSel.value);
    sincronizarFilaAutomaticamente();
  });

  [
    "empresa_select",
    "subgrupo_custom",
    "tipo_documento_select",
    "chkAutoEnviar"
  ].forEach((id) => {
    document.getElementById(id)?.addEventListener("change", sincronizarFilaAutomaticamente);
  });

  atualizarSubgruposPorFluxo("");
  renderizarTriagem();
  renderizarPainelCheckpoint();

  chrome.storage.local.get(
    ["configMaquina", "execucaoStatus", CHAVE_CHECKPOINT_FILA, CHAVE_CACHE_FORNECEDORES, CHAVE_OCR_API_KEY],
    (res) => {
      if (res[CHAVE_OCR_API_KEY]) {
        ocrApiKeyAtual = res[CHAVE_OCR_API_KEY];
      }

      if (res[CHAVE_CACHE_FORNECEDORES] && typeof res[CHAVE_CACHE_FORNECEDORES] === "object") {
        cacheFornecedoresLocal = res[CHAVE_CACHE_FORNECEDORES];
      }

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
      configMaquinaAtual = c;
      if (c.empresa) document.getElementById("empresa_select").value = c.empresa;
      if (c.fluxo && FLUXOS.includes(c.fluxo)) fluxoSel.value = c.fluxo;
      atualizarSubgruposPorFluxo(fluxoSel.value, c.subgrupo || "", { tipoDocumento: c.tipoDocumento || "" });
      if (c.tipoPagamento !== undefined && tipoPagSel) tipoPagSel.value = c.tipoPagamento;
      if (res.execucaoStatus) sincronizarStatusSegundoPlano(res.execucaoStatus);

      try {
        if (chrome.storage && chrome.storage.session) {
          chrome.storage.session.get(["rascunhoPainel"], (sRes) => {
            const r = sRes?.rascunhoPainel;
            if (!r) return;
            if (r.empresa) document.getElementById("empresa_select").value = r.empresa;
            if (r.fluxo && FLUXOS.includes(r.fluxo)) fluxoSel.value = r.fluxo;
            atualizarSubgruposPorFluxo(
              fluxoSel.value,
              r.subgrupo === "__OUTRO__" ? r.subgrupoCustom : r.subgrupo,
              { ...(r.perguntasPrevias || {}), tipoDocumento: r.tipoDocumento || "" }
            );
            if (r.tipoPagamento !== undefined && tipoPagSel) tipoPagSel.value = r.tipoPagamento;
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
    }
  );

  document.getElementById("btnSalvarPadrao").addEventListener("click", () => {
    const procAtivo = processosFila[indiceAtual] || {};
    const configMaquina = {
      empresa: document.getElementById("empresa_select").value,
      fluxo: fluxoSel.value,
      subgrupo: obterSubgrupoSelecionado(),
      tipoDocumento: tipoDocSel?.value || "",
      tipoPagamento: tipoPagSel?.value || "AUTO",
      rateio: procAtivo.rateio || configMaquinaAtual.rateio || "Não",
      rateioDestino: (procAtivo.rateio_destino ?? configMaquinaAtual.rateioDestino ?? "").trim(),
      conta: (procAtivo.conta_contabil ?? configMaquinaAtual.conta ?? "").trim(),
      banco: (procAtivo.banco_pagamento ?? configMaquinaAtual.banco ?? "").trim()
    };
    configMaquinaAtual = configMaquina;
    chrome.storage.local.set({ configMaquina }, () => addLog("Padrao da maquina salvo."));
  });

  document.getElementById("modoUnico").addEventListener("click", () => {
    modoAgrupamento = "unico";
    arquivosMarcadosLote.clear();
    processosFila = [];
    document.getElementById("modoUnico").classList.add("ativo");
    document.getElementById("modoSeparado").classList.remove("ativo");
    sincronizarFilaAutomaticamente();
    renderizarTriagem();
  });

  document.getElementById("modoSeparado").addEventListener("click", () => {
  modoAgrupamento = "separado";
  if (arquivosMarcadosLote.size === 0 && Array.isArray(arquivosCarregados)) {
    arquivosCarregados.forEach((a) => arquivosMarcadosLote.add(a.id));
  }
  processosFila = [];
  indiceAtual = 0;
  document.getElementById("modoSeparado").classList.add("ativo");
  document.getElementById("modoUnico").classList.remove("ativo");
  sincronizarFilaAutomaticamente();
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
    processosFila = [];
    renderizarTriagem();
    sincronizarFilaAutomaticamente();
    addLog("Arquivos reorganizados automaticamente por nome e conteudo.");
  });

  document.getElementById("btnLimparTudo").addEventListener("click", () => {
    arquivosCarregados = [];
    arquivoSelecionadoId = null;
    arquivosMarcadosLote.clear();
    processosFila = [];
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
    chrome.runtime.sendMessage({ acao: "PARAR_FILA_SEGUNDO_PLANO", tabId: tab?.id });
    registrarInterrupcaoFila("Parado manualmente pelo usuario.", checkpointFila.proximoIndice);
  });

  document.getElementById("btnLancar").addEventListener("click", async () => {
    sincronizarFilaAutomaticamente();
    if (!processosFila.length) return;

    const respostasPreviasAtuais = coletarPerguntasPreviasOuFalhar();
    if (!respostasPreviasAtuais) return;

    for (let i = 0; i < processosFila.length; i++) {
      const item = processosFila[i];
      if (item.rateio === "Sim" && !(item.rateio_destino || "").trim()) {
        indiceAtual = i;
        atualizarCardExecucao();
        addLog(`Processo ${i + 1}: informe para onde vai o rateio antes de iniciar.`);
        document.getElementById("edit_proc_rateio_destino")?.focus();
        return;
      }
    }

    const subgrupoPadrao = obterSubgrupoSelecionado();
    const autoEnviar = document.getElementById("chkAutoEnviar").checked;

    const filaCompleta = processosFila.map((p) => {
      const temBoleto = Boolean(p.linha_digitavel) || p.anexos.some((a) => a.destino === "BOLETO");
      const fluxoItem = p.fluxo || fluxoSel.value;
      const subgrupoItem = p.subgrupo || subgrupoPadrao;
      const perfilItem = obterPerfilContexto(fluxoItem, subgrupoItem);
      const prevFinal = { ...respostasPreviasAtuais, ...(p.perguntas_previas || {}) };
      const tipoDocItem = obterTipoDocumentoSelecionado({ ...p, fluxo: fluxoItem, subgrupo: subgrupoItem }, subgrupoItem);
      const ocultarParcelasVenc = Boolean(perfilItem.ocultarParcelasEVencimento);
      const mesmoDia = !ocultarParcelasVenc && fluxoExigeVencimentoMesmoDia(fluxoItem, subgrupoItem, tipoDocItem);
      const vencimentoMesmoDiaCalc = mesmoDia ? obterDataHojeBr() : null;
      const vencimentoItem = ocultarParcelasVenc
        ? ""
        : (vencimentoMesmoDiaCalc || prevFinal.vencimento || p.vencimento || calcularVencimento48hUteis(p.data_emissao));
      const mesRefItem = p.mes_referencia || derivarMesReferenciaBr(p.data_emissao, vencimentoItem);
      const valorRateioFinal = p.rateio === "Sim" ? `Sim - ${(p.rateio_destino || "").trim()}` : "Não";
      const parcelasCalc = ocultarParcelasVenc ? "" : calcularParcelasAutomatico(p.anexos);
      const tipoPagFinal = resolverTipoPagamentoAutomatico(
        { ...p, fluxo: fluxoItem, subgrupo: subgrupoItem },
        subgrupoItem,
        tipoDocItem
      );

      return {
        ...p,
        empresa: document.getElementById("empresa_select").value,
        fluxo: fluxoItem,
        subgrupo: subgrupoItem,
        tipo_documento_portal: tipoDocItem,
        perguntas_previas: prevFinal,
        stop_after_fields: p.stop_after_fields && p.stop_after_fields.length ? p.stop_after_fields : perfilItem.stopAfterFields,
        ocultar_parcelas_vencimento: ocultarParcelasVenc,
        tipo_pagamento: tipoPagFinal,
        parcelas: parcelasCalc,
        valor: (p.valor || "").trim(),
        vencimento: vencimentoItem,
        mes_referencia: mesRefItem,
        data_recebimento: prevFinal.data_recebimento || p.data_emissao || new Date().toLocaleDateString("pt-BR"),
        linha_digitavel: prevFinal.linha_digitavel || p.linha_digitavel || "",
        rateio: valorRateioFinal,
        conta_contabil: (p.conta_contabil || "").trim(),
        banco_pagamento: (p.banco_pagamento || "").trim(),
        numero_chamado: (p.numero_chamado || "").trim(),
        dados_pagamento: (p.dados_pagamento || "").trim() || (temBoleto ? "Boleto" : "Conforme documento anexo"),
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
        tabId: tab?.id,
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
