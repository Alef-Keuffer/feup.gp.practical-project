/* SYNTHETIC demo data. Every company, person and figure here is invented; the
 NIFs only have valid check digits so the validator accepts them. At launch the
 registry record comes from public sources (ADR-0002) and, over time, from
 outcome data. */
const daysAgo = (n) => {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString().slice(0, 10);
};

const customer = {
  name: "Estúdio Lume (demo)",
  nif: "212345672",
  address: "Rua das Flores 10, 4050-262 Porto",
  email: "contas@estudiolume.example",
};

const registry = {
  "501234560": {
    name: "Atlântida Logística, Lda. (demo)", sector: "Transport and logistics", sectorDaysLate: 18,
    incorporated: "2009-03-12", insolvencyNotice: null, accountsFiled: true,
    address: "Zona Industrial de Leça, 4455-000 Matosinhos", email: "financeiro@atlantida.example",
  },
  "502345675": {
    name: "Norte Construções, S.A. (demo)", sector: "Construction", sectorDaysLate: 34,
    incorporated: "2016-06-01", insolvencyNotice: null, accountsFiled: false,
    address: "Av. da Boavista 1200, 4100-112 Porto", email: "contabilidade@norteconstrucoes.example",
  },
  "513456783": {
    name: "Brisa Digital Unipessoal, Lda. (demo)", sector: "IT services", sectorDaysLate: 15,
    incorporated: daysAgoISO(300), insolvencyNotice: null, accountsFiled: true,
    address: "Rua do Almada 50, 4050-032 Porto", email: "ola@brisadigital.example",
  },
  "504567896": {
    name: "Vértice Obras, Lda. (demo)", sector: "Construction", sectorDaysLate: 34,
    incorporated: "2018-09-20", insolvencyNotice: "published 2026-10-02", accountsFiled: false,
    address: "Rua de Santa Catarina 300, 4000-442 Porto", email: "geral@verticeobras.example",
  },
  "223456780": {
    name: "Maria Sousa (demo, sole trader)", sector: "Retail", sectorDaysLate: 22,
    insolvencyNotice: null,
    address: "Rua da Alegria 77, 4000-045 Porto", email: "maria@sousa.example",
  },
};

// The customer's own invoices, as an invoicing tool would export them.
// paidDate null = still open. Due dates are relative to today so the demo
// always has overdue invoices.
const invoices = [
  { no: "FT 2026/101", clientNif: "502345675", issueDate: daysAgo(110), dueDate: daysAgo(80), amount: 2400, paidDate: null },
  { no: "FT 2026/108", clientNif: "504567896", issueDate: daysAgo(70), dueDate: daysAgo(40), amount: 5200, paidDate: null },
  { no: "FT 2026/115", clientNif: "513456783", issueDate: daysAgo(40), dueDate: daysAgo(10), amount: 1250, paidDate: null },
  { no: "FT 2026/119", clientNif: "501234560", issueDate: daysAgo(20), dueDate: daysAgo(-10), amount: 3100, paidDate: null },
  { no: "FT 2026/090", clientNif: "502345675", issueDate: daysAgo(200), dueDate: daysAgo(170), amount: 1800, paidDate: daysAgo(140) },
  { no: "FT 2026/077", clientNif: "223456780", issueDate: daysAgo(260), dueDate: daysAgo(230), amount: 640, paidDate: daysAgo(208) },
  { no: "FT 2026/081", clientNif: "223456780", issueDate: daysAgo(180), dueDate: daysAgo(150), amount: 720, paidDate: daysAgo(134) },
];

function daysAgoISO(n) { return daysAgo(n); }

export { customer, registry, invoices };
