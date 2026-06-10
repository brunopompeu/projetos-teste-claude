import { useState } from "react";

const C = {
  bg: "#F5F5F5", surface: "#FFFFFF", border: "#E4E4E7", borderLight: "#F4F4F5",
  text: "#09090B", textMuted: "#71717A", textXMuted: "#A1A1AA",
  accent: "#2463EB", accentLight: "#EFF6FF",
  logoYellow: "#F5A623", avatarBg: "#1E293B",
};

const STATUS_CONFIG = {
  "Aberto":                            { color: "#B45309", bg: "#FEF3C7", dot: "#F59E0B" },
  "Aprovado N2 — Aguardando Execução": { color: "#065F46", bg: "#D1FAE5", dot: "#059669" },
  "Aprovado N3 — Aguardando Execução": { color: "#064E3B", bg: "#A7F3D0", dot: "#047857" },
  "Aprovado":                          { color: "#065F46", bg: "#D1FAE5", dot: "#059669" },
  "Concluído":                         { color: "#1E3A5F", bg: "#DBEAFE", dot: "#2463EB" },
  "Recusado":                          { color: "#991B1B", bg: "#FEE2E2", dot: "#DC2626" },
  "Voltado ao Solicitante":            { color: "#6D28D9", bg: "#EDE9FE", dot: "#8B5CF6" },
};

const NIVEL_LABELS = { 1: "Nível 1", 2: "Nível 2", 3: "Nível 3" };

// taxasNegociadas: array de { nivel: "produtor"|"conteudo", tipo, atual, solicitada }
// valor formato: "4,59%"  |  "R$ 1,49"  |  "2,00% + R$ 0,50"
const MOCK_ROWS = [
  {
    id: "SOL-1047", nivelAtual: 1,
    idBackoffice: "BO-88421", idCliente: "65430202", dataSolicitacao: "02/06/2026", idHubspot: "65430202",
    solicitante: "Bianca Nogueira", funcao: "KAM", avatarCliente: "Golden",
    aprovacaoFin: "Nível 1", sla: "2 dias", juridico: false, slaVencido: false,
    status: "Aberto",
    taxasNegociadas: [
      { nivel: "produtor", idTaxa: "TX-0091", tipo: "Antecipação Automática - Tarifa Fixa", atual: "R$ 1,49", solicitada: "R$ 0,99" },
      { nivel: "produtor", idTaxa: "TX-0034", tipo: "Tarifa - Venda Sem Afiliado - cobrança feita por Pix", atual: "4,00%", solicitada: "2,50%" },
      { nivel: "conteudo", idTaxa: "TX-0210", tipo: "Tarifa de RVP", atual: "2,00%", solicitada: "1,50%" },
    ],
    alteracaoNivelConta: "Não", alteracaoNivelProduto: "Não",
    novaDataCredito: "D+0", meiosPagamentosAcordados: "Pix · Boleto", dataVctoNegociacao: "30/07/2026",
    idProduto: "PROD-00421",
    produtor: "Estratégia & Timing Análises S.A.",
    faturamento6m: "R$ 1.800.000", faturamentoPrevisto: "R$ 5.000.000",
    historicoFaturamento: "Crescimento médio de 18% m/m nos últimos 6 meses. Pico em março (R$ 420k).",
    projecao: "3 lançamentos previstos — jun, ago e out. Meta: R$ 5M no ano.",
    estruturaTickets: {
      conta: {
        top3: [
          { produto: "Dominando Finanças 2025", vendas6m: 1842, ticketMedio: "R$ 1.997", classificacao: "high" },
          { produto: "Investidor Iniciante", vendas6m: 934, ticketMedio: "R$ 847", classificacao: "mid" },
          { produto: "Planilha Master", vendas6m: 421, ticketMedio: "R$ 197", classificacao: "low" },
        ],
        ticketMedioGeral: "R$ 847",
      },
    },
    meiosPagamento: {
      conta: {
        distribuicao: { pix: 45, boleto: 35, cartao: 20 },
        comportamento: { avista: 62, parcelado: 38, prazoMedio: 3.2 },
      },
    },
    formatoRecebimento: [
      { prazo: "D+0", formaPgto: "Todas as formas" },
    ],
    gestaoFinanceira: [
      { tipo: "Fluxo de caixa estruturado", detalhe: "Recebimento no fluxo D30/60/90 c/ juros do parcelamento" },
      { tipo: "Antecipação de recebíveis", detalhe: "D+0 e D+7 — uso recorrente" },
      { tipo: "Frequência e volume", detalhe: "Alta — antecipa semanalmente" },
    ],
    risco: {
      reembolso: { percentual: 2.1, quantidade: 38 },
      chargeback: { percentual: 0.3, quantidade: 5 },
      motivosRmb: ["Produto não atendeu expectativa", "Desistência após compra"],
      motivosCbk: ["Cartão não reconhecido pelo titular"],
    },
    estrategiaComercial: "Afiliados ativos + lançamentos perpétuos.",
    concorrente: "Kirvano — sem taxa de boleto",
    contexto: "Cliente solicita isenção de tarifas de boleto e pix em D+0. Volume expressivo.",
    comentarios: [
      { id: 1, autor: "Sheila Mony", iniciais: "SM", data: "02/06 09:15", texto: "Recebi a solicitação. Vou analisar o diagnóstico financeiro." },
    ],
  },
  {
    id: "SOL-1042", nivelAtual: 2,
    idBackoffice: "BO-88395", idCliente: "36752899827", dataSolicitacao: "28/05/2026", idHubspot: "36752899",
    solicitante: "Camila Garcia", funcao: "CS", avatarCliente: "Black",
    aprovacaoFin: "Nível 2", sla: "3 dias", juridico: false, slaVencido: true,
    status: "Aberto",
    taxasNegociadas: [
      { nivel: "produtor", idTaxa: "TX-0034", tipo: "Tarifa - Venda Sem Afiliado", atual: "4,59%", solicitada: "3,50%" },
      { nivel: "produtor", idTaxa: "TX-0055", tipo: "Taxa de Parcelamento", atual: "2,00% + R$ 0,50", solicitada: "1,50% + R$ 0,40" },
      { nivel: "conteudo", idTaxa: "TX-0034", tipo: "Tarifa - Venda Sem Afiliado", atual: "4,59%", solicitada: "3,50%" },
      { nivel: "conteudo", idTaxa: "TX-0055", tipo: "Taxa de Parcelamento", atual: "2,00% + R$ 0,50", solicitada: "1,50% + R$ 0,40" },
    ],
    alteracaoNivelConta: "Não", alteracaoNivelProduto: "Não",
    novaDataCredito: "D+7", meiosPagamentosAcordados: "Pix · Cartão · Boleto", dataVctoNegociacao: "30/06/2026",
    idProduto: "PROD-00887",
    produtor: "Vinicius de Souza Santos",
    faturamento6m: "R$ 482.300", faturamentoPrevisto: "R$ 1.200.000",
    historicoFaturamento: "Estável com crescimento em Q1.",
    projecao: "3 lançamentos nos próximos 4 meses.",
    estruturaTickets: {
      conta: {
        top3: [
          { produto: "Método Vendas Ativas", vendas6m: 743, ticketMedio: "R$ 497", classificacao: "mid" },
          { produto: "Mentoria 1:1", vendas6m: 312, ticketMedio: "R$ 1.497", classificacao: "high" },
          { produto: "Ebook Tráfego", vendas6m: 289, ticketMedio: "R$ 97", classificacao: "low" },
        ],
        ticketMedioGeral: "R$ 497",
      },
    },
    meiosPagamento: {
      conta: {
        distribuicao: { pix: 60, boleto: 10, cartao: 30 },
        comportamento: { avista: 55, parcelado: 45, prazoMedio: 4.1 },
      },
    },
    formatoRecebimento: [
      { prazo: "D+7", formaPgto: "Todas as formas" },
      { prazo: "D+14", formaPgto: "Apenas cartão" },
    ],
    gestaoFinanceira: [
      { tipo: "Fluxo de caixa estruturado", detalhe: "Recebimento no fluxo D30 c/ juros do parcelamento" },
      { tipo: "Antecipação de recebíveis", detalhe: "D+7 — uso eventual" },
      { tipo: "Frequência e volume", detalhe: "Baixa — apenas em lançamentos" },
    ],
    risco: {
      reembolso: { percentual: 3.8, quantidade: 71 },
      chargeback: { percentual: 0.5, quantidade: 9 },
      motivosRmb: ["Produto não atendeu expectativa", "Problema técnico no acesso", "Compra duplicada"],
      motivosCbk: ["Compra não reconhecida", "Produto não entregue"],
    },
    estrategiaComercial: "Lançamentos + perpétuo.",
    concorrente: "Hotmart — 2,99%",
    contexto: "Cliente recebeu proposta da Hotmart com 2,99%. Risco alto de churn.",
    comentarios: [
      { id: 1, autor: "Sheila Mony", iniciais: "SM", data: "29/05 14:30", texto: "Análise financeira concluída. Viável. Escalando para aprovação Nível 2." },
    ],
  },
  {
    id: "SOL-1038", nivelAtual: 3,
    idBackoffice: "BO-88310", idCliente: "11049810", dataSolicitacao: "22/05/2026", idHubspot: "11049810",
    solicitante: "Jakson Campos", funcao: "KAM", avatarCliente: "Golden",
    aprovacaoFin: "Nível 3", sla: "5 dias", juridico: true, slaVencido: true,
    status: "Aberto",
    taxasNegociadas: [
      { nivel: "produtor", idTaxa: "TX-0088", tipo: "Antecipação Manual - Tarifa Fixa", atual: "R$ 1,99", solicitada: "R$ 1,50" },
      { nivel: "produtor", idTaxa: "TX-0012", tipo: "Tarifa da Transação", atual: "1,99%", solicitada: "1,50%" },
      { nivel: "produtor", idTaxa: "TX-0177", tipo: "SafeVídeo - Tarifa Fixa", atual: "R$ 2,99", solicitada: "R$ 1,99" },
      { nivel: "conteudo", idTaxa: "TX-0210", tipo: "Tarifa de RVP", atual: "2,00%", solicitada: "1,50%" },
      { nivel: "conteudo", idTaxa: "TX-0301", tipo: "TMB - Tarifa Variável", atual: "R$ 1,20", solicitada: "R$ 0,90" },
    ],
    alteracaoNivelConta: "Golden → Golden Plus", alteracaoNivelProduto: "Não",
    novaDataCredito: "D+0", meiosPagamentosAcordados: "Cartão · Pix", dataVctoNegociacao: "15/06/2026",
    idProduto: "PROD-01193",
    produtor: "A8 Investimentos Infinite LTDA",
    faturamento6m: "R$ 3.200.000", faturamentoPrevisto: "R$ 9.000.000",
    historicoFaturamento: "Top 5 produtores da base. Crescimento de 28% no ano.",
    projecao: "Expansão para novos produtos em Q3.",
    estruturaTickets: {
      conta: {
        top3: [
          { produto: "Imersão Trading Pro", vendas6m: 4821, ticketMedio: "R$ 2.997", classificacao: "high" },
          { produto: "Clube Investidores A8", vendas6m: 2134, ticketMedio: "R$ 1.497", classificacao: "high" },
          { produto: "Curso Renda Variável", vendas6m: 987, ticketMedio: "R$ 797", classificacao: "mid" },
        ],
        ticketMedioGeral: "R$ 2.400",
      },
      produto: {
        nome: "Imersão Trading Pro",
        valor: "R$ 2.997",
        classificacao: "high",
      },
    },
    meiosPagamento: {
      conta: {
        distribuicao: { pix: 30, boleto: 0, cartao: 70 },
        comportamento: { avista: 28, parcelado: 72, prazoMedio: 7.4 },
      },
      produto: {
        distribuicao: { pix: 25, boleto: 0, cartao: 75 },
        comportamento: { avista: 20, parcelado: 80, prazoMedio: 8.1 },
      },
    },
    formatoRecebimento: [
      { prazo: "D+0", formaPgto: "Apenas cartão" },
    ],
    gestaoFinanceira: [
      { tipo: "Fluxo de caixa estruturado", detalhe: "Recebimento no fluxo D0 — antecipação automática ativa" },
      { tipo: "Antecipação de recebíveis", detalhe: "D+0 — uso diário, volume alto" },
      { tipo: "Frequência e volume", detalhe: "Muito alta — antecipa diariamente" },
    ],
    risco: {
      reembolso: { percentual: 1.2, quantidade: 51 },
      chargeback: { percentual: 0.1, quantidade: 4 },
      motivosRmb: ["Desistência após compra", "Produto não atendeu expectativa"],
      motivosCbk: ["Cartão não reconhecido pelo titular"],
    },
    estrategiaComercial: "Perpétuo + eventos presenciais.",
    concorrente: "—",
    contexto: "Conta top 5. Solicita D+0 + isenção tarifas. Necessita aprovação executiva.",
    comentarios: [
      { id: 1, autor: "Sheila Mony", iniciais: "SM", data: "23/05 16:00", texto: "Análise OK. Escalando para N2." },
      { id: 2, autor: "Victor Pitanga", iniciais: "VP", data: "25/05 09:30", texto: "Validei com financeiro. Volume justifica. Escalando para N3." },
    ],
  },
  {
    id: "SOL-1041", nivelAtual: 1,
    idBackoffice: "BO-88390", idCliente: "20177529", dataSolicitacao: "27/05/2026", idHubspot: "20177529",
    solicitante: "Letícia Rodrigues", funcao: "CS", avatarCliente: "Pro",
    aprovacaoFin: "Nível 2", sla: "2 dias", juridico: false, slaVencido: false,
    status: "Aprovado N2 — Aguardando Execução",
    taxasNegociadas: [
      { nivel: "produtor", tipo: "Tarifa - Venda Sem Afiliado", atual: "4,59%", solicitada: "3,99%" },
      { nivel: "conteudo", tipo: "Tarifa - Venda Sem Afiliado", atual: "4,59%", solicitada: "3,99%" },
    ],
    alteracaoNivelConta: "Não", alteracaoNivelProduto: "PSJ Standard → PSJ Pro",
    novaDataCredito: "D+14", meiosPagamentosAcordados: "Pix · Cartão", dataVctoNegociacao: "31/07/2026",
    produtor: "VINICIUS DE SOUZA SANTOS 36752899827",
    faturamento6m: "R$ 310.000", faturamentoPrevisto: "R$ 850.000",
    historicoFaturamento: "Crescimento sólido. Três meses consecutivos acima de R$ 50k.",
    projecao: "2 lançamentos em julho.",
    estruturaTickets: {
      conta: {
        top3: [
          { produto: "Growth Hacking Master", vendas6m: 521, ticketMedio: "R$ 347", classificacao: "mid" },
          { produto: "Ads para Iniciantes", vendas6m: 298, ticketMedio: "R$ 197", classificacao: "low" },
          { produto: "Consultoria Express", vendas6m: 87, ticketMedio: "R$ 997", classificacao: "high" },
        ],
        ticketMedioGeral: "R$ 347",
      },
    },
    meiosPagamento: {
      conta: {
        distribuicao: { pix: 70, boleto: 0, cartao: 30 },
        comportamento: { avista: 78, parcelado: 22, prazoMedio: 2.3 },
      },
    },
    formatoRecebimento: [
      { prazo: "D+14", formaPgto: "Todas as formas" },
    ],
    gestaoFinanceira: [
      { tipo: "Fluxo de caixa estruturado", detalhe: "Recebimento no fluxo D14/30" },
      { tipo: "Antecipação de recebíveis", detalhe: "Não utiliza" },
      { tipo: "Frequência e volume", detalhe: "À confirmar" },
    ],
    risco: {
      reembolso: { percentual: 2.5, quantidade: 19 },
      chargeback: { percentual: 0.4, quantidade: 3 },
      motivosRmb: ["Desistência após compra", "Produto não atendeu expectativa"],
      motivosCbk: ["Compra não reconhecida"],
    },
    estrategiaComercial: "Lançamentos com afiliados.",
    concorrente: "—",
    contexto: "Cliente fiel há 2 anos. Solicita adequação de taxa para nova fase de crescimento.",
    comentarios: [
      { id: 1, autor: "Sheila Mony", iniciais: "SM", data: "28/05 10:00", texto: "Viável. Encaminhei para Pitanga." },
      { id: 2, autor: "Victor Pitanga", iniciais: "VP", data: "29/05 15:00", texto: "Aprovado. Sheila, pode executar e finalizar." },
    ],
  },
  {
    id: "SOL-1035", nivelAtual: 1,
    idBackoffice: "BO-88201", idCliente: "32010884", dataSolicitacao: "10/05/2026", idHubspot: "32010884",
    solicitante: "Ana Lima", funcao: "CS", avatarCliente: "Pro",
    aprovacaoFin: "Nível 2", sla: "1 dia", juridico: false, slaVencido: false,
    status: "Concluído",
    taxasNegociadas: [
      { nivel: "produtor", tipo: "Tarifa do PSJ", atual: "4,59%", solicitada: "3,99%" },
      { nivel: "conteudo", tipo: "Tarifa de RVP", atual: "2,00%", solicitada: "1,50%" },
    ],
    alteracaoNivelConta: "Não", alteracaoNivelProduto: "PSJ Standard → PSJ Pro",
    novaDataCredito: "D+14", meiosPagamentosAcordados: "Pix · Cartão", dataVctoNegociacao: "31/07/2026",
    produtor: "NM Creative Mind Negócios Digitais LTDA",
    faturamento6m: "R$ 218.500", faturamentoPrevisto: "R$ 600.000",
    historicoFaturamento: "Crescimento consistente.",
    projecao: "2 lançamentos em junho.",
    estruturaTickets: {
      conta: {
        top3: [
          { produto: "NM Criatividade Digital", vendas6m: 412, ticketMedio: "R$ 297", classificacao: "mid" },
          { produto: "Curso Edição Pro", vendas6m: 187, ticketMedio: "R$ 197", classificacao: "low" },
          { produto: "Mentoria Creators", vendas6m: 43, ticketMedio: "R$ 1.197", classificacao: "high" },
        ],
        ticketMedioGeral: "R$ 297",
      },
      produto: {
        nome: "NM Criatividade Digital",
        valor: "R$ 297",
        classificacao: "mid",
      },
    },
    meiosPagamento: {
      conta: {
        distribuicao: { pix: 80, boleto: 0, cartao: 20 },
        comportamento: { avista: 85, parcelado: 15, prazoMedio: 1.8 },
      },
      produto: {
        distribuicao: { pix: 82, boleto: 0, cartao: 18 },
        comportamento: { avista: 88, parcelado: 12, prazoMedio: 1.5 },
      },
    },
    formatoRecebimento: [
      { prazo: "D+14", formaPgto: "Todas as formas" },
    ],
    gestaoFinanceira: [
      { tipo: "Fluxo de caixa estruturado", detalhe: "Recebimento no fluxo D14/30" },
      { tipo: "Antecipação de recebíveis", detalhe: "Não utiliza" },
      { tipo: "Frequência e volume", detalhe: "Baixa — sem padrão definido" },
    ],
    risco: {
      reembolso: { percentual: 4.5, quantidade: 43 },
      chargeback: { percentual: 0.8, quantidade: 8 },
      motivosRmb: ["Produto não atendeu expectativa", "Problema técnico no acesso", "Desistência após compra"],
      motivosCbk: ["Compra não reconhecida", "Cartão não reconhecido pelo titular"],
    },
    estrategiaComercial: "Lançamentos com afiliados.",
    concorrente: "—",
    contexto: "Conta em crescimento acelerado. 2 lançamentos em junho.",
    comentarios: [],
  },
];

// Grid: sem colunas de taxa individual — substituído por "Itens negociados"
const GRID = "110px 130px 130px 75px minmax(140px,1.5fr) minmax(120px,1.2fr) 90px 95px 90px 110px 36px";
const COL_LABELS = [
  "Data solicitação","ID solicitação HubSpot","Solicitante","Função",
  "Tipo taxa – Produtor","Tipo taxa – Conteúdo",
  "Avatar Cliente","Aprovação Fin","SLA (por nível)","Aguardando Jurídico?","",
];

const KPI_DEFS = [
  { key: "total",    label: "Total",                          color: C.accent,  borderColor: C.border,    filter: () => true },
  { key: "aberto",   label: "Aberto",                         color: "#B45309", borderColor: "#F59E0B",   filter: r => r.status === "Aberto" },
  { key: "nivel1",   label: "Nível 1",                        color: "#2463EB", borderColor: "#2463EB",   filter: r => r.nivelAtual === 1 },
  { key: "nivel2",   label: "Nível 2",                        color: "#7C3AED", borderColor: "#7C3AED",   filter: r => r.nivelAtual === 2 },
  { key: "nivel3",   label: "Nível 3",                        color: "#BE185D", borderColor: "#BE185D",   filter: r => r.nivelAtual === 3 },
  { key: "aprovN2",  label: "Aprovado N2 — Aguardando Exec.", color: "#065F46", borderColor: "#059669",   filter: r => r.status === "Aprovado N2 — Aguardando Execução" },
  { key: "aprovN3",  label: "Aprovado N3 — Aguardando Exec.", color: "#064E3B", borderColor: "#047857",   filter: r => r.status === "Aprovado N3 — Aguardando Execução" },
  { key: "voltado",  label: "Voltado ao Solicitante",         color: "#6D28D9", borderColor: "#8B5CF6",   filter: r => r.status === "Voltado ao Solicitante" },
  { key: "juridico", label: "Aguardando Jurídico",            color: "#B45309", borderColor: "#F59E0B",   filter: r => r.juridico === true },
  { key: "sla",      label: "SLA Acima",                      color: "#DC2626", borderColor: "#DC2626",   filter: r => r.slaVencido === true },
];

// ── Atoms ─────────────────────────────────────────────────────────────────────
function StatusBadge({ status }) {
  const cfg = STATUS_CONFIG[status] || { color: "#71717A", bg: "#F4F4F5", dot: "#A1A1AA" };
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 5, padding: "2px 8px", borderRadius: 20, fontSize: 11, fontWeight: 600, color: cfg.color, background: cfg.bg, whiteSpace: "nowrap" }}>
      <span style={{ width: 5, height: 5, borderRadius: "50%", background: cfg.dot, flexShrink: 0 }} />{status}
    </span>
  );
}
function AvatarBadge({ v }) {
  const map = { Lite: "#71717A", Pro: "#2463EB", Black: "#18181B", Golden: "#B45309", "Agências": "#7C3AED" };
  return <span style={{ padding: "2px 8px", borderRadius: 4, fontSize: 11, fontWeight: 700, color: "#fff", background: map[v] || "#71717A" }}>{v}</span>;
}
function Tag({ children }) {
  return <span style={{ padding: "2px 8px", borderRadius: 4, fontSize: 11, fontWeight: 600, color: C.textMuted, background: C.bg, border: `1px solid ${C.border}` }}>{children}</span>;
}
function Txt({ children, mono, sm, dim }) {
  return <div style={{ padding: "0 8px" }}><span style={{ fontSize: sm ? 11 : 12, color: dim ? C.textXMuted : C.textMuted, fontFamily: mono ? "monospace" : "inherit" }}>{children}</span></div>;
}

// ── Tax Table ─────────────────────────────────────────────────────────────────
function TaxTable({ taxas }) {
  const produtor = taxas.filter(t => t.nivel === "produtor");
  const conteudo = taxas.filter(t => t.nivel === "conteudo");

  const THead = () => (
    <div style={{ display: "grid", gridTemplateColumns: "90px 1fr 90px 90px", gap: 0, background: "#FAFAFA", borderRadius: "6px 6px 0 0", borderBottom: `1px solid ${C.border}` }}>
      {["ID Taxa", "Tipo de Taxa", "Atual", "Solicitada"].map((h, i) => (
        <div key={h} style={{ padding: "6px 10px", fontSize: 10, fontWeight: 700, color: C.textXMuted, letterSpacing: "0.06em", textAlign: i > 1 ? "right" : "left" }}>{h.toUpperCase()}</div>
      ))}
    </div>
  );

  const TRow = ({ item, last }) => (
    <div style={{ display: "grid", gridTemplateColumns: "90px 1fr 90px 90px", borderBottom: last ? "none" : `1px solid ${C.borderLight}`, background: C.surface }}>
      <div style={{ padding: "7px 10px", fontSize: 11, color: C.textXMuted, fontFamily: "monospace" }}>{item.idTaxa ?? "—"}</div>
      <div style={{ padding: "7px 10px", fontSize: 12, color: C.text }}>{item.tipo}</div>
      <div style={{ padding: "7px 10px", fontSize: 12, color: C.textMuted, textAlign: "right", fontFamily: "monospace" }}>{item.atual}</div>
      <div style={{ padding: "7px 10px", fontSize: 12, color: "#059669", fontWeight: 700, textAlign: "right", fontFamily: "monospace" }}>{item.solicitada}</div>
    </div>
  );

  const Group = ({ label, items }) => {
    if (!items.length) return null;
    return (
      <div style={{ marginBottom: 12 }}>
        <div style={{ fontSize: 10, fontWeight: 700, color: C.textXMuted, letterSpacing: "0.06em", marginBottom: 6 }}>{label}</div>
        <div style={{ border: `1px solid ${C.border}`, borderRadius: 8, overflow: "hidden" }}>
          <THead />
          {items.map((item, i) => <TRow key={i} item={item} last={i === items.length - 1} />)}
        </div>
      </div>
    );
  };

  return (
    <div>
      <Group label="NÍVEL PRODUTOR" items={produtor} />
      <Group label="NÍVEL PRODUTO" items={conteudo} />
    </div>
  );
}

// ── Header ────────────────────────────────────────────────────────────────────
function Header() {
  return (
    <div style={{ height: 52, background: C.surface, borderBottom: `1px solid ${C.border}`, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 20px", flexShrink: 0 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <div style={{ width: 30, height: 30, borderRadius: "50%", background: C.logoYellow, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ fontSize: 14, fontWeight: 900, color: "#fff" }}>B</span>
          </div>
          <span style={{ fontSize: 14, fontWeight: 700, color: C.text }}>BackOffice</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 4, padding: "4px 10px", border: `1px solid ${C.border}`, borderRadius: 6, fontSize: 13, color: C.text, cursor: "pointer" }}>
          Backoffice <span style={{ fontSize: 10, color: C.textXMuted, marginLeft: 2 }}>▼</span>
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <div style={{ width: 30, height: 30, borderRadius: "50%", background: C.avatarBg, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700 }}>SM</div>
        <span style={{ fontSize: 13, color: C.text }}>Sheila Mony</span>
        <span style={{ fontSize: 10, color: C.textXMuted }}>▼</span>
      </div>
    </div>
  );
}

function Sidebar() {
  const Sec = ({ l }) => <div style={{ fontSize: 10, fontWeight: 700, color: C.textXMuted, letterSpacing: "0.08em", padding: "16px 20px 6px" }}>{l}</div>;
  const Item = ({ l, active }) => (
    <div style={{ padding: "7px 20px", fontSize: 13, cursor: "pointer", color: active ? C.accent : C.textMuted, fontWeight: active ? 600 : 400, background: active ? C.accentLight : "none", borderLeft: active ? `2px solid ${C.accent}` : "2px solid transparent" }}>{l}</div>
  );
  return (
    <div style={{ width: 220, flexShrink: 0, background: C.surface, borderRight: `1px solid ${C.border}`, height: "100%" }}>
      <Item l="Clientes" /><Sec l="COMERCIAL" /><Item l="Taxas de Concorrentes" /><Item l="Taxas de Serviços" /><Item l="Benefícios" />
      <Sec l="FINANCEIRO" /><Item l="Conciliação de Regulari..." /><Item l="Gestores de Reembolso" /><Item l="Solicitações de Reimb..." /><Item l="Trocas de Titularidade" /><Item l="Reembolsos" />
      <Item l="Solicitações Comerciais" active />
    </div>
  );
}

function KpiCard({ def, count, isActive, onClick }) {
  const [hov, setHov] = useState(false);
  return (
    <div onClick={onClick} onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{ flex: 1, minWidth: 100, background: isActive ? `${def.color}08` : C.surface, border: `1.5px solid ${isActive ? def.borderColor : C.border}`, borderTop: `3px solid ${isActive || hov ? def.borderColor : C.border}`, borderRadius: 8, padding: "14px 18px", cursor: "pointer", transition: "all 0.15s ease", boxShadow: isActive ? `0 0 0 3px ${def.borderColor}18` : hov ? "0 4px 12px rgba(0,0,0,0.08)" : "none" }}>
      <div style={{ fontSize: 26, fontWeight: 800, color: isActive || hov ? def.color : C.text }}>{count}</div>
      <div style={{ fontSize: 11, color: isActive ? def.color : C.textMuted, fontWeight: isActive ? 600 : 400, marginTop: 3 }}>{def.label}</div>
      {isActive && <div style={{ fontSize: 10, color: def.color, marginTop: 4, fontWeight: 600 }}>Filtrando ✕</div>}
    </div>
  );
}

function ColHeader() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: GRID, padding: "10px 16px", background: "#FAFAFA", borderRadius: 8, border: `1px solid ${C.border}` }}>
      {COL_LABELS.map((l, i) => (
        <div key={i} style={{ padding: "0 8px", paddingLeft: i === 0 ? 0 : 8, fontSize: 11, fontWeight: 700, color: C.textXMuted, letterSpacing: "0.04em" }}>{l.toUpperCase()}</div>
      ))}
    </div>
  );
}

function RowCard({ row, isSelected, onClick }) {
  const [hov, setHov] = useState(false);
  const produtorTipos = [...new Set(row.taxasNegociadas.filter(t => t.nivel === "produtor").map(t => t.tipo))];
  const conteudoTipos = [...new Set(row.taxasNegociadas.filter(t => t.nivel === "conteudo").map(t => t.tipo))];
  const totalItens = row.taxasNegociadas.length;

  return (
    <div onClick={onClick} onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{ display: "grid", gridTemplateColumns: GRID, alignItems: "center", padding: "0 16px", minHeight: 64, background: C.surface, borderRadius: 8, border: isSelected ? `1.5px solid ${C.accent}` : `1.5px solid ${C.border}`, borderLeft: row.slaVencido && !isSelected ? `3px solid #DC2626` : isSelected ? `1.5px solid ${C.accent}` : `1.5px solid ${C.border}`, boxShadow: isSelected ? `0 0 0 3px ${C.accent}18, 0 2px 10px rgba(0,0,0,0.08)` : hov ? "0 4px 18px rgba(0,0,0,0.10)" : "0 1px 3px rgba(0,0,0,0.04)", cursor: "pointer", transition: "box-shadow 0.15s ease" }}>
      <Txt>{row.dataSolicitacao}</Txt>
      <Txt mono>{row.idHubspot}</Txt>
      <Txt>{row.solicitante}</Txt>
      <div style={{ padding: "0 8px" }}><Tag>{row.funcao}</Tag></div>
      {/* Tipo taxa produtor — primeiro da lista */}
      <div style={{ padding: "0 8px" }}><span style={{ fontSize: 11, color: C.textMuted, lineHeight: 1.4 }}>{produtorTipos[0] ?? "—"}{produtorTipos.length > 1 ? <span style={{ color: C.textXMuted }}> +{produtorTipos.length - 1}</span> : ""}</span></div>
      {/* Tipo taxa conteúdo */}
      <div style={{ padding: "0 8px" }}><span style={{ fontSize: 11, color: conteudoTipos.length ? C.textMuted : C.textXMuted, lineHeight: 1.4 }}>{conteudoTipos[0] ?? "—"}{conteudoTipos.length > 1 ? <span style={{ color: C.textXMuted }}> +{conteudoTipos.length - 1}</span> : ""}</span></div>
      <div style={{ padding: "0 8px" }}><AvatarBadge v={row.avatarCliente} /></div>
      <Txt>{row.aprovacaoFin}</Txt>
      <div style={{ padding: "0 8px" }}><span style={{ fontSize: 12, color: row.slaVencido ? "#DC2626" : C.textMuted, fontWeight: row.slaVencido ? 700 : 400 }}>{row.slaVencido ? "⚠ " : ""}{row.sla}</span></div>
      <div style={{ padding: "0 8px" }}>{row.juridico ? <span style={{ padding: "2px 8px", borderRadius: 4, fontSize: 11, fontWeight: 600, color: "#B45309", background: "#FEF3C7" }}>Sim</span> : <span style={{ fontSize: 12, color: C.textXMuted }}>Não</span>}</div>
      <div style={{ textAlign: "center", fontSize: 18, color: hov || isSelected ? C.accent : C.textXMuted, transition: "color 0.15s" }}>›</div>
    </div>
  );
}

// ── Action Area ───────────────────────────────────────────────────────────────
function ActionArea({ row, onUpdateRow, dataAlteracaoTaxa }) {
  const [mode, setMode] = useState(null);
  const [text, setText] = useState("");
  const [error, setError] = useState(false);
  const [dateError, setDateError] = useState(false);
  const nivel = row.nivelAtual;
  const isAprovadoAguardando = row.status === "Aprovado N2 — Aguardando Execução" || row.status === "Aprovado N3 — Aguardando Execução";
  const isEncerrado = ["Concluído", "Recusado"].includes(row.status);
  const reset = () => { setMode(null); setText(""); setError(false); };

  const confirm = () => {
    const needsText = ["recusar","voltar","escalar2","escalar3","desescalar1","desescalar2","finalizar"].includes(mode);
    if (needsText && !text.trim()) { setError(true); return; }
    const needsDate = ["aprovar", "finalizar"].includes(mode);
    if (needsDate && !dataAlteracaoTaxa) { setDateError(true); return; }
    setDateError(false);
    const newComment = text.trim() ? { id: Date.now(), autor: "Sheila Mony", iniciais: "SM", data: new Date().toLocaleString("pt-BR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }).replace(",",""), texto: text.trim(), tipo: ["recusar","voltar","aprovar","finalizar"].includes(mode) ? "hubspot" : "interno" } : null;
    const updates = { comentarios: newComment ? [...row.comentarios, newComment] : row.comentarios };
    if (mode === "aprovar") { updates.status = nivel === 1 ? "Aprovado" : `Aprovado N${nivel} — Aguardando Execução`; if (nivel > 1) updates.nivelAtual = 1; }
    else if (mode === "recusar") updates.status = "Recusado";
    else if (mode === "voltar") updates.status = "Voltado ao Solicitante";
    else if (mode === "escalar2") { updates.nivelAtual = 2; updates.status = "Aberto"; }
    else if (mode === "escalar3") { updates.nivelAtual = 3; updates.status = "Aberto"; }
    else if (mode === "desescalar1") { updates.nivelAtual = 1; updates.status = "Aberto"; }
    else if (mode === "desescalar2") { updates.nivelAtual = 2; updates.status = "Aberto"; }
    else if (mode === "finalizar") updates.status = "Concluído";
    onUpdateRow(updates); reset();
  };

  const Btn = ({ label, onClick, variant = "default" }) => {
    const styles = { default: { bg: C.surface, color: C.text, border: `1px solid ${C.border}` }, primary: { bg: "#059669", color: "#fff", border: "none" }, danger: { bg: "#FEF2F2", color: "#DC2626", border: "1px solid #FCA5A5" }, warning: { bg: "#FEF3C7", color: "#B45309", border: "1px solid #FCD34D" }, escalate: { bg: "#EDE9FE", color: "#6D28D9", border: "1px solid #C4B5FD" }, descalate: { bg: "#F0F7FF", color: C.accent, border: `1px solid ${C.accent}40` }, finalize: { bg: C.accent, color: "#fff", border: "none" }, ghost: { bg: "none", color: C.textMuted, border: `1px solid ${C.border}` } };
    const s = styles[variant];
    return <button onClick={onClick} style={{ padding: "7px 13px", borderRadius: 6, fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "inherit", background: s.bg, color: s.color, border: s.border, whiteSpace: "nowrap" }}>{label}</button>;
  };

  if (isEncerrado) return <div style={{ padding: "14px 24px", borderTop: `1px solid ${C.border}`, background: "#FAFAFA" }}><div style={{ fontSize: 12, color: C.textXMuted, textAlign: "center" }}>Solicitação encerrada — sem ações disponíveis</div></div>;

  const modeConfig = {
    aprovar:     { title: "Mensagem para o solicitante", placeholder: "Opcional — será enviada ao HubSpot", req: false, confirmLabel: "Confirmar Aprovação", confirmVariant: "primary" },
    recusar:     { title: "Mensagem para o solicitante *", placeholder: "Explique o motivo da recusa (obrigatório — enviado ao HubSpot)", req: true, confirmLabel: "Confirmar Recusa", confirmVariant: "danger" },
    voltar:      { title: "Mensagem para o solicitante *", placeholder: "Indique o que precisa ser atualizado no formulário (obrigatório)", req: true, confirmLabel: "Enviar ao Solicitante", confirmVariant: "warning" },
    escalar2:    { title: "Motivo da escalada para Nível 2 *", placeholder: "Obrigatório — ficará registrado como comentário interno", req: true, confirmLabel: "Escalar para N2", confirmVariant: "escalate" },
    escalar3:    { title: "Motivo da escalada para Nível 3 *", placeholder: "Obrigatório — ficará registrado como comentário interno", req: true, confirmLabel: "Escalar para N3", confirmVariant: "escalate" },
    desescalar1: { title: "Motivo da desescalada para Nível 1 *", placeholder: "Obrigatório — ficará registrado como comentário interno", req: true, confirmLabel: "Desescalar para N1", confirmVariant: "descalate" },
    desescalar2: { title: "Motivo da desescalada para Nível 2 *", placeholder: "Obrigatório — ficará registrado como comentário interno", req: true, confirmLabel: "Desescalar para N2", confirmVariant: "descalate" },
    comentario:  { title: "Comentário interno BO", placeholder: "Visível apenas dentro do BackOffice", req: false, confirmLabel: "Salvar Comentário", confirmVariant: "default" },
    finalizar:   { title: "Mensagem para o solicitante *", placeholder: "Confirme que a taxa foi alterada no sistema (obrigatório — enviado ao HubSpot)", req: true, confirmLabel: "Finalizar e Notificar Solicitante", confirmVariant: "finalize" },
  };

  return (
    <div style={{ padding: "14px 24px 16px", borderTop: `1px solid ${C.border}`, background: "#FAFAFA", flexShrink: 0 }}>
      {isAprovadoAguardando && (
        <div style={{ marginBottom: 12, padding: "12px 14px", background: "#F0FDF4", border: "1px solid #86EFAC", borderRadius: 8, display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 16 }}>✅</span>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#166534" }}>{row.status}</div>
            <div style={{ fontSize: 11, color: "#15803D", marginTop: 1 }}>Execute a alteração nas telas de taxa e clique em Finalizar.</div>
          </div>
        </div>
      )}
      {mode ? (
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
            <span style={{ fontSize: 11, fontWeight: 700, color: C.textMuted }}>{modeConfig[mode]?.title}</span>
            <button onClick={reset} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 12, color: C.textMuted, fontFamily: "inherit" }}>✕ Cancelar</button>
          </div>
          <textarea value={text} onChange={e => { setText(e.target.value); setError(false); }} placeholder={modeConfig[mode]?.placeholder} rows={3}
            style={{ width: "100%", boxSizing: "border-box", padding: "8px 10px", borderRadius: 6, border: `1px solid ${error ? "#DC2626" : C.border}`, fontSize: 12, fontFamily: "inherit", resize: "none", outline: "none", color: C.text, background: C.surface }} />
          {error && <div style={{ fontSize: 11, color: "#DC2626", marginTop: 3 }}>Este campo é obrigatório.</div>}
          {dateError && <div style={{ fontSize: 11, color: "#DC2626", marginTop: 6 }}>⚠ Preencha a data de alteração da taxa antes de continuar.</div>}
          <div style={{ display: "flex", gap: 8, marginTop: 10, justifyContent: "flex-end" }}>
            <Btn label="Cancelar" onClick={reset} variant="ghost" />
            <Btn label={modeConfig[mode]?.confirmLabel} onClick={confirm} variant={modeConfig[mode]?.confirmVariant} />
          </div>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {isAprovadoAguardando
              ? <Btn label="✓ Finalizar e Notificar Solicitante" onClick={() => setMode("finalizar")} variant="finalize" />
              : <Btn label="✓ Aprovar" onClick={() => setMode("aprovar")} variant="primary" />}
            {!isAprovadoAguardando && <>
              <Btn label="✕ Recusar" onClick={() => setMode("recusar")} variant="danger" />
              <Btn label="↩ Voltar ao Solicitante" onClick={() => setMode("voltar")} variant="warning" />
            </>}
          </div>
          {!isAprovadoAguardando && (
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {nivel === 1 && <Btn label="↑ Escalar para N2" onClick={() => setMode("escalar2")} variant="escalate" />}
              {nivel === 2 && <><Btn label="↑ Escalar para N3" onClick={() => setMode("escalar3")} variant="escalate" /><Btn label="↓ Desescalar para N1" onClick={() => setMode("desescalar1")} variant="descalate" /></>}
              {nivel === 3 && <><Btn label="↓ Desescalar para N2" onClick={() => setMode("desescalar2")} variant="descalate" /><Btn label="↓ Desescalar para N1" onClick={() => setMode("desescalar1")} variant="descalate" /></>}
              <Btn label="💬 Comentário BO" onClick={() => setMode("comentario")} variant="ghost" />
            </div>
          )}
          {isAprovadoAguardando && <Btn label="💬 Comentário BO" onClick={() => setMode("comentario")} variant="ghost" />}
        </div>
      )}
    </div>
  );
}

function CommentThread({ comentarios }) {
  if (!comentarios.length) return null;
  return (
    <div style={{ padding: "0 24px 4px" }}>
      <div style={{ fontSize: 10, fontWeight: 700, color: C.textXMuted, letterSpacing: "0.08em", marginBottom: 10 }}>COMENTÁRIOS INTERNOS BO</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {comentarios.map(c => (
          <div key={c.id} style={{ display: "flex", gap: 10 }}>
            <div style={{ width: 28, height: 28, borderRadius: "50%", background: c.tipo === "hubspot" ? "#DBEAFE" : C.avatarBg, color: c.tipo === "hubspot" ? C.accent : "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 700, flexShrink: 0 }}>{c.iniciais}</div>
            <div style={{ flex: 1, background: c.tipo === "hubspot" ? "#F0F7FF" : C.bg, border: `1px solid ${c.tipo === "hubspot" ? C.accent + "30" : C.border}`, borderRadius: 8, padding: "8px 10px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
                <span style={{ fontSize: 11, fontWeight: 600, color: C.text }}>{c.autor}</span>
                <span style={{ fontSize: 10, color: C.textXMuted }}>{c.data}{c.tipo === "hubspot" ? " · enviado ao HubSpot" : ""}</span>
              </div>
              <div style={{ fontSize: 12, color: C.textMuted, lineHeight: 1.5 }}>{c.texto}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Formato de Recebimento ────────────────────────────────────────────────────
function FormatoRecebimento({ data }) {
  if (!data?.length) return <span style={{ fontSize: 12, color: "#A1A1AA" }}>—</span>;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      {data.map((item, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, padding: "7px 12px", background: "#F9FAFB", borderRadius: 6, border: "1px solid #E4E4E7" }}>
          <span style={{ padding: "2px 8px", borderRadius: 4, fontSize: 12, fontWeight: 700, color: "#2463EB", background: "#EFF6FF", fontFamily: "monospace" }}>{item.prazo}</span>
          <span style={{ fontSize: 12, color: "#71717A" }}>{item.formaPgto}</span>
        </div>
      ))}
    </div>
  );
}

// ── Gestão Financeira ─────────────────────────────────────────────────────────
function GestaoFinanceira({ data }) {
  if (!data?.length) return <span style={{ fontSize: 12, color: "#A1A1AA" }}>—</span>;
  return (
    <div style={{ border: "1px solid #E4E4E7", borderRadius: 8, overflow: "hidden" }}>
      {data.map((item, i) => (
        <div key={i} style={{ display: "flex", gap: 0, borderBottom: i < data.length - 1 ? "1px solid #F4F4F5" : "none", background: "#fff" }}>
          <div style={{ padding: "9px 12px", fontSize: 11, fontWeight: 600, color: "#374151", minWidth: 200, borderRight: "1px solid #F4F4F5", background: "#FAFAFA" }}>{item.tipo}</div>
          <div style={{ padding: "9px 12px", fontSize: 12, color: "#71717A", flex: 1 }}>{item.detalhe}</div>
        </div>
      ))}
    </div>
  );
}

// ── Risco ─────────────────────────────────────────────────────────────────────
function Risco({ data }) {
  if (!data) return <div style={{ padding: "10px 12px", background: "#F5F5F5", borderRadius: 6, fontSize: 12, color: "#A1A1AA" }}>Sem dados disponíveis</div>;

  const riskColor = (pct, limites) => pct <= limites[0] ? "#059669" : pct <= limites[1] ? "#B45309" : "#DC2626";
  const rmb = riskColor(data.reembolso.percentual, [3, 6]);
  const cbk = riskColor(data.chargeback.percentual, [0.5, 1]);

  const MotivosList = ({ label, motivos, color }) => (
    <div style={{ flex: 1 }}>
      <div style={{ fontSize: 10, fontWeight: 700, color: "#A1A1AA", letterSpacing: "0.06em", marginBottom: 6 }}>{label}</div>
      {motivos.length > 0
        ? motivos.map((m, i) => (
          <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 6, marginBottom: 4 }}>
            <span style={{ width: 5, height: 5, borderRadius: "50%", background: color, flexShrink: 0, marginTop: 5 }} />
            <span style={{ fontSize: 11, color: "#374151", lineHeight: 1.5 }}>{m}</span>
          </div>
        ))
        : <span style={{ fontSize: 11, color: "#A1A1AA" }}>Sem ocorrências</span>
      }
    </div>
  );

  return (
    <div style={{ border: `1px solid #E4E4E7`, borderRadius: 8, overflow: "hidden" }}>
      {/* Métricas */}
      <div style={{ display: "flex", borderBottom: `1px solid #F4F4F5` }}>
        <div style={{ flex: 1, padding: "12px 14px", borderRight: `1px solid #F4F4F5` }}>
          <div style={{ fontSize: 10, fontWeight: 700, color: "#A1A1AA", letterSpacing: "0.06em", marginBottom: 4 }}>REEMBOLSO — ÚLTIMOS 6M</div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
            <span style={{ fontSize: 22, fontWeight: 800, color: rmb }}>{data.reembolso.percentual.toFixed(1)}%</span>
            <span style={{ fontSize: 12, color: "#71717A" }}>{data.reembolso.quantidade} ocorrências</span>
          </div>
        </div>
        <div style={{ flex: 1, padding: "12px 14px" }}>
          <div style={{ fontSize: 10, fontWeight: 700, color: "#A1A1AA", letterSpacing: "0.06em", marginBottom: 4 }}>CHARGEBACK — ÚLTIMOS 6M</div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
            <span style={{ fontSize: 22, fontWeight: 800, color: cbk }}>{data.chargeback.percentual.toFixed(1)}%</span>
            <span style={{ fontSize: 12, color: "#71717A" }}>{data.chargeback.quantidade} ocorrências</span>
          </div>
        </div>
      </div>
      {/* Motivos */}
      <div style={{ display: "flex", gap: 0, padding: "12px 14px", background: "#FAFAFA" }}>
        <MotivosList label="PRINCIPAIS MOTIVOS RMB" motivos={data.motivosRmb} color="#B45309" />
        <div style={{ width: 1, background: "#F4F4F5", margin: "0 16px" }} />
        <MotivosList label="PRINCIPAIS MOTIVOS CBK" motivos={data.motivosCbk} color="#DC2626" />
      </div>
    </div>
  );
}

// ── Meios de Pagamento ────────────────────────────────────────────────────────
function MeiosPagamento({ data }) {
  if (!data) return <div style={{ padding: "10px 12px", background: "#F5F5F5", borderRadius: 6, fontSize: 12, color: "#A1A1AA" }}>Sem dados disponíveis</div>;

  const Bar = ({ label, value, color }) => (
    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 5 }}>
      <span style={{ fontSize: 11, color: "#71717A", minWidth: 52 }}>{label}</span>
      <div style={{ flex: 1, height: 6, background: "#F4F4F5", borderRadius: 3, overflow: "hidden" }}>
        <div style={{ width: `${value}%`, height: "100%", background: color, borderRadius: 3, transition: "width 0.3s" }} />
      </div>
      <span style={{ fontSize: 11, fontWeight: 700, color: "#09090B", minWidth: 34, textAlign: "right" }}>{value}%</span>
    </div>
  );

  const Block = ({ titulo, d }) => (
    <div>
      <div style={{ fontSize: 10, fontWeight: 700, color: "#A1A1AA", letterSpacing: "0.07em", marginBottom: 8 }}>{titulo}</div>
      <div style={{ border: `1px solid #E4E4E7`, borderRadius: 8, overflow: "hidden" }}>
        <div style={{ padding: "12px 14px", borderBottom: `1px solid #F4F4F5` }}>
          <div style={{ fontSize: 10, fontWeight: 700, color: "#A1A1AA", letterSpacing: "0.06em", marginBottom: 8 }}>DISTRIBUIÇÃO POR MÉTODO</div>
          {d.distribuicao.pix > 0   && <Bar label="Pix"    value={d.distribuicao.pix}    color="#10B981" />}
          {d.distribuicao.boleto > 0 && <Bar label="Boleto" value={d.distribuicao.boleto} color="#F59E0B" />}
          {d.distribuicao.cartao > 0 && <Bar label="Cartão" value={d.distribuicao.cartao} color="#3B82F6" />}
        </div>
        <div style={{ padding: "12px 14px", display: "flex", gap: 16 }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: "#A1A1AA", letterSpacing: "0.06em", marginBottom: 6 }}>COMPORTAMENTO</div>
            <Bar label="À vista"    value={d.comportamento.avista}    color="#059669" />
            <Bar label="Parcelado"  value={d.comportamento.parcelado} color="#8B5CF6" />
          </div>
          <div style={{ borderLeft: `1px solid #F4F4F5`, paddingLeft: 16, display: "flex", flexDirection: "column", justifyContent: "center", minWidth: 110 }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: "#A1A1AA", letterSpacing: "0.06em", marginBottom: 4 }}>PRAZO MÉDIO</div>
            <div style={{ fontSize: 20, fontWeight: 800, color: "#09090B" }}>{d.comportamento.prazoMedio.toFixed(1)}<span style={{ fontSize: 12, fontWeight: 400, color: "#71717A", marginLeft: 2 }}>parcelas</span></div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {data.conta   && <Block titulo="NÍVEL CONTA — MÉDIA TOP 3 PRODUTOS"   d={data.conta} />}
      {data.produto && <Block titulo="NÍVEL PRODUTO"                         d={data.produto} />}
    </div>
  );
}

// ── Estrutura de Tickets ──────────────────────────────────────────────────────
function EstruturaTickets({ data }) {
  if (!data) return <div style={{ padding: "10px 12px", background: "#F5F5F5", borderRadius: 6, fontSize: 12, color: "#A1A1AA" }}>Sem dados disponíveis</div>;

  const ClassBadge = ({ v }) => {
    const map = { low: { color: "#71717A", bg: "#F4F4F5" }, mid: { color: "#B45309", bg: "#FEF3C7" }, high: { color: "#065F46", bg: "#D1FAE5" } };
    const s = map[v] || map.mid;
    return <span style={{ padding: "1px 7px", borderRadius: 4, fontSize: 10, fontWeight: 700, color: s.color, background: s.bg }}>{v.toUpperCase()}</span>;
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {/* Nível Conta — Top 3 */}
      {data.conta && (
        <div>
          <div style={{ fontSize: 10, fontWeight: 700, color: "#A1A1AA", letterSpacing: "0.07em", marginBottom: 6 }}>NÍVEL CONTA — TOP 3 PRODUTOS</div>
          <div style={{ border: `1px solid #E4E4E7`, borderRadius: 8, overflow: "hidden" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 80px 100px 60px", background: "#FAFAFA", borderBottom: `1px solid #E4E4E7` }}>
              {["Produto", "Vendas 6M", "Ticket Médio", "Classe"].map((h, i) => (
                <div key={h} style={{ padding: "6px 10px", fontSize: 10, fontWeight: 700, color: "#A1A1AA", letterSpacing: "0.06em", textAlign: i > 0 ? "right" : "left" }}>{h.toUpperCase()}</div>
              ))}
            </div>
            {data.conta.top3.map((item, i) => (
              <div key={i} style={{ display: "grid", gridTemplateColumns: "1fr 80px 100px 60px", borderBottom: i < 2 ? `1px solid #F4F4F5` : "none", background: "#fff" }}>
                <div style={{ padding: "8px 10px", fontSize: 12, color: "#09090B", display: "flex", alignItems: "center", gap: 6 }}>
                  <span style={{ fontSize: 10, fontWeight: 700, color: "#A1A1AA", minWidth: 14 }}>#{i + 1}</span>
                  {item.produto}
                </div>
                <div style={{ padding: "8px 10px", fontSize: 12, color: "#71717A", textAlign: "right", fontFamily: "monospace" }}>{item.vendas6m.toLocaleString("pt-BR")}</div>
                <div style={{ padding: "8px 10px", fontSize: 12, color: "#09090B", fontWeight: 600, textAlign: "right", fontFamily: "monospace" }}>{item.ticketMedio}</div>
                <div style={{ padding: "8px 10px", textAlign: "right" }}><ClassBadge v={item.classificacao} /></div>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 6 }}>
            <span style={{ fontSize: 11, color: "#71717A" }}>Ticket médio geral: <strong style={{ color: "#09090B" }}>{data.conta.ticketMedioGeral}</strong></span>
          </div>
        </div>
      )}

      {/* Nível Produto */}
      {data.produto && (
        <div>
          <div style={{ fontSize: 10, fontWeight: 700, color: "#A1A1AA", letterSpacing: "0.07em", marginBottom: 6 }}>NÍVEL PRODUTO</div>
          <div style={{ border: `1px solid #E4E4E7`, borderRadius: 8, overflow: "hidden" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 110px 60px", background: "#FAFAFA", borderBottom: `1px solid #E4E4E7` }}>
              {["Produto", "Valor", "Classe"].map((h, i) => (
                <div key={h} style={{ padding: "6px 10px", fontSize: 10, fontWeight: 700, color: "#A1A1AA", letterSpacing: "0.06em", textAlign: i > 0 ? "right" : "left" }}>{h.toUpperCase()}</div>
              ))}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 110px 60px", background: "#fff" }}>
              <div style={{ padding: "8px 10px", fontSize: 12, color: "#09090B" }}>{data.produto.nome}</div>
              <div style={{ padding: "8px 10px", fontSize: 12, color: "#09090B", fontWeight: 600, textAlign: "right", fontFamily: "monospace" }}>{data.produto.valor}</div>
              <div style={{ padding: "8px 10px", textAlign: "right" }}><ClassBadge v={data.produto.classificacao} /></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ── Detail Panel ──────────────────────────────────────────────────────────────
function DetailPanel({ row, onClose, onUpdateRow }) {
  const [dataAlteracaoTaxa, setDataAlteracaoTaxa] = useState(row.dataAlteracaoTaxa || "");
  const Sec = ({ label }) => <div style={{ fontSize: 10, fontWeight: 700, color: C.textXMuted, letterSpacing: "0.08em", padding: "16px 0 8px" }}>{label}</div>;
  const F = ({ label, value, mono, warn }) => (
    <div style={{ display: "flex", gap: 8, paddingBottom: 8, borderBottom: `1px solid ${C.borderLight}`, alignItems: "flex-start" }}>
      <span style={{ fontSize: 11, color: C.textMuted, minWidth: 190, flexShrink: 0, paddingTop: 1 }}>{label}</span>
      <span style={{ fontSize: 12, color: warn ? "#DC2626" : C.text, fontWeight: warn ? 700 : 500, flex: 1, fontFamily: mono ? "monospace" : "inherit", lineHeight: 1.5 }}>{value ?? "—"}</span>
    </div>
  );
  const FBlock = ({ label, value }) => (
    <div style={{ marginBottom: 8 }}>
      <div style={{ fontSize: 11, color: C.textMuted, marginBottom: 4 }}>{label}</div>
      <div style={{ padding: "10px 12px", background: C.bg, borderRadius: 6, fontSize: 12, color: C.text, lineHeight: 1.6, border: `1px solid ${C.borderLight}` }}>{value ?? "—"}</div>
    </div>
  );

  return (
    <div style={{ position: "fixed", top: 0, right: 0, bottom: 0, width: 580, background: C.surface, borderLeft: `1px solid ${C.border}`, boxShadow: "-8px 0 32px rgba(0,0,0,0.08)", display: "flex", flexDirection: "column", zIndex: 200, fontFamily: "inherit" }}>
      {/* Topo */}
      <div style={{ padding: "18px 24px 14px", borderBottom: `1px solid ${C.border}`, flexShrink: 0 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 5, flexWrap: "wrap" }}>
              <StatusBadge status={row.status} />
              {row.slaVencido && <span style={{ padding: "2px 8px", borderRadius: 4, fontSize: 11, fontWeight: 600, color: "#DC2626", background: "#FEE2E2" }}>⚠ SLA Vencido</span>}
              <span style={{ padding: "2px 8px", borderRadius: 4, fontSize: 11, fontWeight: 600, color: "#fff", background: row.nivelAtual === 1 ? "#2463EB" : row.nivelAtual === 2 ? "#7C3AED" : "#BE185D" }}>{NIVEL_LABELS[row.nivelAtual]}</span>
            </div>
            <div style={{ fontSize: 14, fontWeight: 700, color: C.text }}>{row.produtor}</div>
            <div style={{ fontSize: 12, color: C.textMuted, marginTop: 2 }}>
              ID HubSpot: <span style={{ fontFamily: "monospace", color: C.text }}>{row.idHubspot}</span>
              <span style={{ margin: "0 8px", color: C.textXMuted }}>·</span>
              ID BO: <span style={{ fontFamily: "monospace", color: C.text }}>{row.idBackoffice}</span>
            </div>
          </div>
          <button onClick={onClose} style={{ background: "none", border: `1px solid ${C.border}`, cursor: "pointer", fontSize: 14, color: C.textMuted, padding: "4px 8px", borderRadius: 6, fontFamily: "inherit" }}>✕</button>
        </div>
      </div>

      {/* Corpo */}
      <div style={{ flex: 1, overflowY: "auto", padding: "4px 24px 20px" }}>
        <Sec label="IDENTIFICAÇÃO" />
        <F label="Data solicitação"       value={row.dataSolicitacao} />
        <F label="ID solicitação HubSpot" value={row.idHubspot} mono />
        <F label="ID BackOffice"          value={row.idBackoffice} mono />
        <F label="ID Cliente"             value={row.idCliente} mono />
        <F label="Solicitante"            value={row.solicitante} />
        <F label="Função"                 value={row.funcao} />
        <F label="Avatar Cliente"         value={<AvatarBadge v={row.avatarCliente} />} />
        <F label="Aprovação Fin"          value={row.aprovacaoFin} />
        <F label="SLA (por nível)"        value={row.sla} warn={row.slaVencido} />
        <F label="Aguardando Jurídico"    value={row.juridico ? "Sim" : "Não"} />

        <Sec label="CONDIÇÕES NEGOCIADAS" />
        <div style={{ marginBottom: 16 }}>
          <TaxTable taxas={row.taxasNegociadas} />
          {row.taxasNegociadas.some(t => t.nivel === "conteudo") && (
            <div style={{ marginTop: 10 }}>
              <F label="ID do Produto" value={row.idProduto ?? "—"} mono />
            </div>
          )}
        </div>
        <F label="Meios de pagamento acordados"  value={row.meiosPagamentosAcordados} />
        <F label="Data vcto da negociação"       value={row.dataVctoNegociacao} />

        <Sec label="DIAGNÓSTICO FINANCEIRO" />
        <F label="Faturamento últimos 6M"     value={row.faturamento6m} />
        <F label="Faturamento previsto (ano)" value={row.faturamentoPrevisto} />
        <div style={{ display: "flex", gap: 8, paddingBottom: 8, borderBottom: `1px solid ${C.borderLight}`, alignItems: "flex-start" }}>
          <span style={{ fontSize: 11, color: C.textMuted, minWidth: 190, flexShrink: 0, paddingTop: 1 }}>Formato de recebimento</span>
          <div style={{ flex: 1 }}><FormatoRecebimento data={row.formatoRecebimento} /></div>
        </div>
        <div style={{ marginBottom: 8, paddingBottom: 8, borderBottom: `1px solid ${C.borderLight}` }}>
          <div style={{ fontSize: 11, color: C.textMuted, marginBottom: 8 }}>Gestão financeira</div>
          <GestaoFinanceira data={row.gestaoFinanceira} />
        </div>
        <div style={{ marginBottom: 8 }}>
          <div style={{ fontSize: 11, color: C.textMuted, marginBottom: 8 }}>Meios de pagamento</div>
          <MeiosPagamento data={row.meiosPagamento} />
        </div>
        <FBlock label="Histórico de faturamento" value={row.historicoFaturamento} />
        <FBlock label="Projeção"                 value={row.projecao} />
        <div style={{ marginBottom: 8 }}>
          <div style={{ fontSize: 11, color: C.textMuted, marginBottom: 8 }}>Estrutura de tickets</div>
          <EstruturaTickets data={row.estruturaTickets} />
        </div>
        <div style={{ marginBottom: 8 }}>
          <div style={{ fontSize: 11, color: C.textMuted, marginBottom: 8 }}>Risco</div>
          <Risco data={row.risco} />
        </div>
        <FBlock label="Estratégia comercial"     value={row.estrategiaComercial} />

        {row.concorrente !== "—" && (
          <><Sec label="CONCORRÊNCIA" /><F label="Proposta do concorrente" value={row.concorrente} /></>
        )}

        <Sec label="CONTEXTO DA SOLICITAÇÃO" />
        <div style={{ padding: "12px 14px", background: "#F0F7FF", borderRadius: 8, fontSize: 12, color: "#1E40AF", lineHeight: 1.6, borderLeft: `3px solid ${C.accent}`, marginBottom: 16 }}>{row.contexto}</div>

        <CommentThread comentarios={row.comentarios} />

        {/* Data de alteração da taxa — preenchida pelo usuário antes de aprovar/finalizar */}
        <div style={{ margin: "16px 0 8px" }}>
          <div style={{ fontSize: 10, fontWeight: 700, color: C.textXMuted, letterSpacing: "0.08em", marginBottom: 8 }}>DATA DE ALTERAÇÃO DA TAXA</div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 14px", background: "#F0F7FF", borderRadius: 8, border: `1px solid ${C.accent}30` }}>
            <span style={{ fontSize: 12, color: C.textMuted, flex: 1 }}>Data em que a alteração será aplicada no sistema</span>
            <input
              type="date"
              value={dataAlteracaoTaxa}
              onChange={e => setDataAlteracaoTaxa(e.target.value)}
              style={{ padding: "6px 10px", borderRadius: 6, border: `1px solid ${dataAlteracaoTaxa ? C.accent : C.border}`, fontSize: 12, fontFamily: "inherit", outline: "none", color: C.text, background: "#fff", cursor: "pointer" }}
            />
          </div>
        </div>
      </div>

      <ActionArea row={row} onUpdateRow={onUpdateRow} dataAlteracaoTaxa={dataAlteracaoTaxa} />
    </div>
  );
}

// ── Advanced Filters ──────────────────────────────────────────────────────────
function AdvancedFilters({ filters, onChange, onClear }) {
  const C2 = { label: { fontSize: 10, fontWeight: 700, color: "#A1A1AA", letterSpacing: "0.07em", marginBottom: 6, display: "block" } };
  const ALL_STATUS = Object.keys(STATUS_CONFIG);
  const inp = { padding: "6px 10px", borderRadius: 6, border: `1px solid #E4E4E7`, fontSize: 12, color: "#09090B", background: "#fff", fontFamily: "inherit", outline: "none", width: "100%" };

  const toggle = (key, value) => {
    const cur = filters[key] || [];
    onChange({ ...filters, [key]: cur.includes(value) ? cur.filter(v => v !== value) : [...cur, value] });
  };

  const set = (key, value) => onChange({ ...filters, [key]: value });

  const activeCount = [
    filters.status?.length,
    filters.solicitante, filters.funcao, filters.avatar,
    filters.juridico, filters.slaVencido,
    filters.dataDe, filters.dataAte, filters.vctoNegociacaoDe, filters.vctoNegociacaoAte,
    filters.nivelAtual, filters.aprovacaoFin,
  ].filter(Boolean).length;

  const Group = ({ label, children }) => (
    <div style={{ borderBottom: `1px solid #F4F4F5`, paddingBottom: 16, marginBottom: 16 }}>
      <div style={{ fontSize: 10, fontWeight: 700, color: "#A1A1AA", letterSpacing: "0.08em", marginBottom: 10 }}>{label}</div>
      {children}
    </div>
  );

  const Row = ({ children }) => <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>{children}</div>;

  const Field = ({ label, children, flex = "1 1 160px" }) => (
    <div style={{ flex, minWidth: 130 }}>
      <span style={C2.label}>{label}</span>
      {children}
    </div>
  );

  return (
    <div style={{ background: "#fff", border: `1px solid #E4E4E7`, borderRadius: 8, padding: "20px 20px 4px", marginBottom: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <span style={{ fontSize: 12, fontWeight: 700, color: "#09090B" }}>
          Filtros avançados {activeCount > 0 && <span style={{ marginLeft: 6, padding: "1px 7px", borderRadius: 10, fontSize: 11, background: "#EFF6FF", color: "#2463EB", fontWeight: 700 }}>{activeCount}</span>}
        </span>
        {activeCount > 0 && <button onClick={onClear} style={{ background: "none", border: "none", fontSize: 12, color: "#71717A", cursor: "pointer", fontFamily: "inherit" }}>Limpar tudo</button>}
      </div>

      {/* NEGOCIAÇÃO — Status multi-select */}
      <Group label="NEGOCIAÇÃO">
        <div style={{ fontSize: 10, fontWeight: 700, color: "#A1A1AA", letterSpacing: "0.07em", marginBottom: 8 }}>STATUS</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 12 }}>
          {ALL_STATUS.map(s => {
            const cfg = STATUS_CONFIG[s];
            const active = filters.status?.includes(s);
            return (
              <button key={s} onClick={() => toggle("status", s)} style={{
                display: "inline-flex", alignItems: "center", gap: 5,
                padding: "3px 10px", borderRadius: 20, fontSize: 11, fontWeight: 600, cursor: "pointer",
                color: active ? cfg.color : "#71717A",
                background: active ? cfg.bg : "#F5F5F5",
                border: `1.5px solid ${active ? cfg.dot : "#E4E4E7"}`,
                transition: "all 0.1s",
              }}>
                <span style={{ width: 5, height: 5, borderRadius: "50%", background: active ? cfg.dot : "#A1A1AA", flexShrink: 0 }} />
                {s}
              </button>
            );
          })}
        </div>
        <Row>
          <Field label="AGUARDANDO JURÍDICO" flex="0 0 160px">
            <select value={filters.juridico || ""} onChange={e => set("juridico", e.target.value)} style={inp}>
              <option value="">Todos</option>
              <option value="sim">Sim</option>
              <option value="nao">Não</option>
            </select>
          </Field>
          <Field label="SLA ACIMA" flex="0 0 140px">
            <button onClick={() => set("slaVencido", !filters.slaVencido)} style={{
              width: "100%", padding: "6px 10px", borderRadius: 6, fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "inherit",
              background: filters.slaVencido ? "#FEE2E2" : "#F5F5F5",
              color: filters.slaVencido ? "#DC2626" : "#71717A",
              border: `1px solid ${filters.slaVencido ? "#FCA5A5" : "#E4E4E7"}`,
            }}>
              {filters.slaVencido ? "✓ Apenas vencidos" : "Todos"}
            </button>
          </Field>
        </Row>
      </Group>

      {/* RESPONSÁVEL */}
      <Group label="RESPONSÁVEL">
        <Row>
          <Field label="SOLICITANTE">
            <input value={filters.solicitante || ""} onChange={e => set("solicitante", e.target.value)} placeholder="Nome do solicitante" style={inp} />
          </Field>
          <Field label="FUNÇÃO" flex="0 0 160px">
            <select value={filters.funcao || ""} onChange={e => set("funcao", e.target.value)} style={inp}>
              <option value="">Todos</option>
              {["KAM","CS","Closer","Farming"].map(o => <option key={o}>{o}</option>)}
            </select>
          </Field>
        </Row>
      </Group>

      {/* CONTA */}
      <Group label="CONTA">
        <Row>
          <Field label="AVATAR CLIENTE" flex="0 0 180px">
            <select value={filters.avatar || ""} onChange={e => set("avatar", e.target.value)} style={inp}>
              <option value="">Todos</option>
              {["Lite","Pro","Black","Golden","Agências"].map(o => <option key={o}>{o}</option>)}
            </select>
          </Field>
        </Row>
      </Group>

      {/* PERÍODO */}
      <Group label="PERÍODO">
        <Row>
          <Field label="DATA SOLICITAÇÃO — DE">
            <input type="date" value={filters.dataDe || ""} onChange={e => set("dataDe", e.target.value)} style={inp} />
          </Field>
          <Field label="DATA SOLICITAÇÃO — ATÉ">
            <input type="date" value={filters.dataAte || ""} onChange={e => set("dataAte", e.target.value)} style={inp} />
          </Field>
          <Field label="VCTO NEGOCIAÇÃO — DE">
            <input type="date" value={filters.vctoNegociacaoDe || ""} onChange={e => set("vctoNegociacaoDe", e.target.value)} style={inp} />
          </Field>
          <Field label="VCTO NEGOCIAÇÃO — ATÉ">
            <input type="date" value={filters.vctoNegociacaoAte || ""} onChange={e => set("vctoNegociacaoAte", e.target.value)} style={inp} />
          </Field>
        </Row>
      </Group>

      {/* APROVAÇÃO */}
      <div style={{ marginBottom: 16 }}>
        <div style={{ fontSize: 10, fontWeight: 700, color: "#A1A1AA", letterSpacing: "0.08em", marginBottom: 10 }}>APROVAÇÃO</div>
        <Row>
          <Field label="NÍVEL ATUAL" flex="0 0 160px">
            <select value={filters.nivelAtual || ""} onChange={e => set("nivelAtual", e.target.value)} style={inp}>
              <option value="">Todos</option>
              {["1","2","3"].map(o => <option key={o} value={o}>Nível {o}</option>)}
            </select>
          </Field>
          <Field label="APROVAÇÃO FIN" flex="0 0 160px">
            <select value={filters.aprovacaoFin || ""} onChange={e => set("aprovacaoFin", e.target.value)} style={inp}>
              <option value="">Todos</option>
              {["Nível 1","Nível 2","Nível 3"].map(o => <option key={o}>{o}</option>)}
            </select>
          </Field>
        </Row>
      </div>
    </div>
  );
}

// ── App ───────────────────────────────────────────────────────────────────────
export default function App() {
  const [rows, setRows]           = useState(MOCK_ROWS);
  const [selected, setSelected]   = useState(null);
  const [kpiFilter, setKpiFilter] = useState("aberto");
  const [search, setSearch]       = useState("");
  const [showAdv, setShowAdv]     = useState(false);
  const [advFilters, setAdvFilters] = useState({ status: [], solicitante: "", funcao: "", avatar: "", juridico: "", slaVencido: false, dataDe: "", dataAte: "", vctoNegociacaoDe: "", vctoNegociacaoAte: "", nivelAtual: "", aprovacaoFin: "" });

  const handleKpi = (key) => { setKpiFilter(prev => prev === key ? null : key); setSelected(null); };
  const handleUpdateRow = (updates) => {
    setRows(prev => prev.map(r => r.id === selected.id ? { ...r, ...updates } : r));
    setSelected(prev => ({ ...prev, ...updates }));
  };
  const clearAdv = () => setAdvFilters({ status: [], solicitante: "", funcao: "", avatar: "", juridico: "", slaVencido: false, dataDe: "", dataAte: "", vctoNegociacaoDe: "", vctoNegociacaoAte: "", nivelAtual: "", aprovacaoFin: "" });

  const ARCHIVED = ["Concluído", "Recusado"];
  const showingArchived = advFilters.status?.some(s => ARCHIVED.includes(s));

  const kpiFn = kpiFilter ? KPI_DEFS.find(d => d.key === kpiFilter)?.filter ?? (() => true) : () => true;

  const parseDate = (str) => {
    if (!str) return null;
    const [d, m, y] = str.split("/");
    return new Date(`${y}-${m}-${d}`);
  };

  const filtered = rows.filter(r => {
    if (ARCHIVED.includes(r.status) && !showingArchived) return false;
    if (!kpiFn(r)) return false;
    if (search && ![r.produtor, r.id, r.idHubspot, r.solicitante].some(v => v.toLowerCase().includes(search.toLowerCase()))) return false;
    if (advFilters.status?.length && !advFilters.status.includes(r.status)) return false;
    if (advFilters.solicitante && !r.solicitante.toLowerCase().includes(advFilters.solicitante.toLowerCase())) return false;
    if (advFilters.funcao && r.funcao !== advFilters.funcao) return false;
    if (advFilters.avatar && r.avatarCliente !== advFilters.avatar) return false;
    if (advFilters.juridico === "sim" && !r.juridico) return false;
    if (advFilters.juridico === "nao" && r.juridico) return false;
    if (advFilters.slaVencido && !r.slaVencido) return false;
    if (advFilters.nivelAtual && r.nivelAtual !== parseInt(advFilters.nivelAtual)) return false;
    if (advFilters.aprovacaoFin && r.aprovacaoFin !== advFilters.aprovacaoFin) return false;
    if (advFilters.dataDe || advFilters.dataAte) {
      const d = parseDate(r.dataSolicitacao);
      if (advFilters.dataDe && d && d < new Date(advFilters.dataDe)) return false;
      if (advFilters.dataAte && d && d > new Date(advFilters.dataAte)) return false;
    }
    if (advFilters.vctoNegociacaoDe || advFilters.vctoNegociacaoAte) {
      const d = parseDate(r.dataVctoNegociacao);
      if (advFilters.vctoNegociacaoDe && d && d < new Date(advFilters.vctoNegociacaoDe)) return false;
      if (advFilters.vctoNegociacaoAte && d && d > new Date(advFilters.vctoNegociacaoAte)) return false;
    }
    return true;
  });

  const advActiveCount = [
    advFilters.status?.length, advFilters.solicitante, advFilters.funcao, advFilters.avatar,
    advFilters.juridico, advFilters.slaVencido, advFilters.dataDe, advFilters.dataAte,
    advFilters.vctoNegociacaoDe, advFilters.vctoNegociacaoAte, advFilters.nivelAtual, advFilters.aprovacaoFin,
  ].filter(Boolean).length;

  const inp = { padding: "6px 10px", borderRadius: 6, border: `1px solid #E4E4E7`, fontSize: 12, color: "#09090B", background: "#fff", fontFamily: "inherit", outline: "none", cursor: "pointer" };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh", fontFamily: "'Inter','Helvetica Neue',Arial,sans-serif", background: "#F5F5F5" }}>
      <Header />
      <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
        <Sidebar />
        <div style={{ flex: 1, overflowY: "auto" }}>
          <div style={{ padding: "24px 32px" }}>
            <div style={{ display: "flex", gap: 6, fontSize: 13, color: "#71717A", marginBottom: 16 }}>
              {["Home","Financeiro","Solicitações Comerciais"].map((item, i, arr) => (
                <span key={i} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  {i > 0 && <span style={{ color: "#A1A1AA" }}>/</span>}
                  <span style={{ color: i === arr.length-1 ? "#09090B" : "#71717A", fontWeight: i === arr.length-1 ? 500 : 400 }}>{item}</span>
                </span>
              ))}
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
              <div>
                <h1 style={{ margin: 0, fontSize: 22, fontWeight: 700, color: "#09090B" }}>Aprovação de Taxas</h1>
                <p style={{ margin: "4px 0 0", fontSize: 13, color: "#71717A" }}>Listagem principal</p>
              </div>
              <button onClick={() => setShowAdv(v => !v)} style={{
                ...inp, fontWeight: 600, padding: "8px 16px",
                color: showAdv ? "#2463EB" : "#09090B",
                border: `1px solid ${showAdv ? "#2463EB" : "#E4E4E7"}`,
                background: showAdv ? "#EFF6FF" : "#fff",
              }}>
                Filtros avançados{advActiveCount > 0 ? ` (${advActiveCount})` : ""}
              </button>
            </div>

            <div style={{ display: "flex", gap: 12, marginBottom: 20, flexWrap: "wrap" }}>
              {KPI_DEFS.map(def => <KpiCard key={def.key} def={def} count={rows.filter(def.filter).length} isActive={kpiFilter === def.key} onClick={() => handleKpi(def.key)} />)}
            </div>

            {kpiFilter && (
              <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 14px", background: "#EFF6FF", border: `1px solid #2463EB30`, borderRadius: 6, marginBottom: 12, fontSize: 12, color: "#2463EB" }}>
                <span>Exibindo: <strong>{KPI_DEFS.find(d => d.key === kpiFilter)?.label}</strong> ({filtered.length} resultado{filtered.length !== 1 ? "s" : ""})</span>
                <button onClick={() => setKpiFilter(null)} style={{ marginLeft: "auto", background: "none", border: "none", cursor: "pointer", fontSize: 13, color: "#2463EB", fontFamily: "inherit", fontWeight: 700 }}>✕ Limpar</button>
              </div>
            )}

            {/* Barra de busca */}
            <div style={{ background: "#fff", border: `1px solid #E4E4E7`, borderRadius: 8, padding: "12px 16px", display: "flex", gap: 10, alignItems: "center", marginBottom: showAdv ? 8 : 16 }}>
              <div style={{ position: "relative", flex: 1 }}>
                <span style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: "#A1A1AA", fontSize: 13 }}>🔍</span>
                <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Busque pelo produtor, solicitante, ID HubSpot..." style={{ ...inp, cursor: "text", width: "100%", paddingLeft: 30, boxSizing: "border-box" }} />
              </div>
              <span style={{ fontSize: 12, color: "#A1A1AA" }}>{filtered.length} resultado{filtered.length !== 1 ? "s" : ""}</span>
            </div>

            {showAdv && <AdvancedFilters filters={advFilters} onChange={setAdvFilters} onClear={clearAdv} />}

            <ColHeader />
            <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 8 }}>
              {filtered.length === 0
                ? <div style={{ background: "#fff", border: `1px solid #E4E4E7`, borderRadius: 8, padding: 48, textAlign: "center" }}><div style={{ fontSize: 32, marginBottom: 8 }}>🗂️</div><div style={{ fontSize: 13, color: "#71717A" }}>Nenhuma solicitação encontrada</div></div>
                : filtered.map(row => <RowCard key={row.id} row={row} isSelected={selected?.id === row.id} onClick={() => setSelected(row)} />)
              }
            </div>
          </div>
        </div>
      </div>

      {selected && (
        <>
          <div onClick={() => setSelected(null)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.2)", zIndex: 199 }} />
          <DetailPanel row={selected} onClose={() => setSelected(null)} onUpdateRow={handleUpdateRow} />
        </>
      )}
    </div>
  );
}
