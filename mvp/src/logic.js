/* Pure logic for the MVP: no DOM, so `node --test` can run it.
 Terms follow GLOSSARY.md: customer, client, sociedade, sole trader, risk check,
 recommended action, days late. */
// Statutory commercial late-interest rate, 2nd half of 2026, and the fixed
// compensation per invoice (DL 62/2013). See docs/product.md.
export const LATE_INTEREST_RATE = 0.104;
export const FIXED_COMPENSATION_EUR = 40;
const DAY_MS = 86400000;

/** Portuguese NIF: 9 digits, mod-11 check digit. */
export function isValidNif(nif) {
  if (!/^\d{9}$/.test(nif)) return false;
  let sum = 0;
  for (let i = 0; i < 8; i++) sum += Number(nif[i]) * (9 - i);
  const r = 11 - (sum % 11);
  return (r >= 10 ? 0 : r) === Number(nif[8]);
}

/** 'sociedade' (starts with 5), 'sole-trader' (1, 2, 3, 8), else 'other'. */
export function nifKind(nif) {
  const d = nif[0];
  if (d === "5") return "sociedade";
  if ("1238".includes(d)) return "sole-trader";
  return "other";
}

function monthsSince(isoDate, today) {
  const a = new Date(isoDate), b = today;
  return (b.getFullYear() - a.getFullYear()) * 12 + (b.getMonth() - a.getMonth());
}

/**
 * Risk check for a prospective client.
 * - sociedade: a risk level and a recommended action, from a transparent rule set.
 * - sole trader: facts and sector benchmarks only, never a level (ADR-0002).
 * `profile` is the synthetic registry record; `history` is the customer's own
 * invoices to this client.
 */
export function riskCheck(nif, profile, history, today) {
  today = today || new Date();
  const kind = nifKind(nif);
  const ownHistory = summariseHistory(history || []);

  if (kind === "sole-trader") {
    return {
      kind, level: null, recommended: null,
      reasonNoLevel: "A sole trader is a natural person, so the GDPR applies and an automated score would be an automated decision about them (ADR-0002). We show facts and sector benchmarks instead.",
      facts: [
        { label: "Public insolvency notice", value: profile ? (profile.insolvencyNotice ? "Yes" : "None found") : "No data in demo set" },
        { label: "Your own history with this client", value: ownHistory.text },
        ...(profile ? [{ label: "Sector benchmark: average days late (" + profile.sector + ")", value: profile.sectorDaysLate + " days" }] : []),
      ],
      factors: [],
    };
  }

  if (kind !== "sociedade" || !profile) {
    return { kind, level: null, recommended: null, noData: true, facts: [], factors: [] };
  }

  const factors = [{ label: "Baseline", points: 20, detail: "Every new client starts here" }];
  if (profile.insolvencyNotice)
    factors.push({ label: "Insolvency notice published", points: 60, detail: "Citius notice, " + profile.insolvencyNotice });
  const months = monthsSince(profile.incorporated, today);
  if (months < 24) factors.push({ label: "Incorporated under 2 years ago", points: 20, detail: months + " months old" });
  else if (months < 60) factors.push({ label: "Incorporated under 5 years ago", points: 8, detail: Math.floor(months / 12) + " years old" });
  if (profile.sectorDaysLate > 30) factors.push({ label: "Sector pays very late", points: 15, detail: profile.sector + ": " + profile.sectorDaysLate + " days late on average" });
  else if (profile.sectorDaysLate > 20) factors.push({ label: "Sector pays late", points: 8, detail: profile.sector + ": " + profile.sectorDaysLate + " days late on average" });
  if (!profile.accountsFiled) factors.push({ label: "Annual accounts not filed on time", points: 10, detail: "IES filing overdue" });
  if (ownHistory.count > 0 && ownHistory.avgDaysLate > 15)
    factors.push({ label: "Your own history: pays late", points: 10, detail: ownHistory.text });

  const score = Math.min(100, factors.reduce((s, f) => s + f.points, 0));
  const level = score < 35 ? "Low" : score < 60 ? "Medium" : "High";
  return {
    kind, level, score, factors,
    facts: [{ label: "Your own history with this client", value: ownHistory.text }],
    recommended: recommendedAction(level),
  };
}

export function recommendedAction(level) {
  if (level === "High")
    return { title: "Ask for payment in advance", terms: "100% up front, or at least 50% deposit with the balance before delivery. Do not extend credit terms.", clause: "Work starts on receipt of the deposit." };
  if (level === "Medium")
    return { title: "Ask for a deposit and shorten the terms", terms: "30% deposit, balance due in 15 days instead of 30 or 60.", clause: "Late payment accrues statutory commercial interest plus the fixed compensation (DL 62/2013)." };
  return { title: "Standard terms", terms: "30-day payment terms are reasonable.", clause: "Add the statutory-interest clause to the quote so late payment has a stated consequence." };
}

export function daysLate(dueDate, today, paidDate) {
  const end = paidDate ? new Date(paidDate) : today;
  return Math.max(0, Math.floor((startOfDay(end) - startOfDay(new Date(dueDate))) / DAY_MS));
}
function startOfDay(d) { return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime(); }

export function summariseHistory(invoices) {
  const paid = invoices.filter((i) => i.paidDate);
  if (!paid.length) return { count: 0, avgDaysLate: 0, text: "No previous invoices to this client" };
  const avg = Math.round(paid.reduce((s, i) => s + daysLate(i.dueDate, new Date(), i.paidDate), 0) / paid.length);
  return { count: paid.length, avgDaysLate: avg, text: paid.length + " paid invoice" + (paid.length > 1 ? "s" : "") + ", on average " + avg + " days late" };
}

/** Simple interest on the principal, from the day after the due date. */
export function statutoryInterest(principal, days) {
  const interest = round2(principal * LATE_INTEREST_RATE * days / 365);
  const compensation = days > 0 ? FIXED_COMPENSATION_EUR : 0;
  return { interest, compensation, total: round2(principal + interest + compensation) };
}
function round2(n) { return Math.round(n * 100) / 100; }

/** Pick the reminder stage for how late an invoice is. */
export function reminderStage(days) {
  if (days <= 0) return null;
  if (days <= 14) return 1;
  if (days <= 45) return 2;
  return 3;
}

export const eur = (n) => n.toLocaleString("pt-PT", { style: "currency", currency: "EUR" });
export const ptDate = (iso) => new Date(iso).toLocaleDateString("pt-PT");

/**
 * Reminder drafts. The customer reads, edits, approves and sends: the product
 * never sends on its own and never negotiates (ADR-0001).
 */
export function reminderDraft(stage, ctx) {
  const { customer, client, invoice, days } = ctx;
  const owed = statutoryInterest(invoice.amount, days);
  const head = "Assunto: Fatura " + invoice.no + " em atraso\n\nExmos. Srs. " + client.name + ",\n\n";
  const sign = "\n\nCom os melhores cumprimentos,\n" + customer.name;
  if (stage === 1) {
    return {
      pt: head + "Verificámos que a fatura " + invoice.no + ", no valor de " + eur(invoice.amount) + ", venceu em " + ptDate(invoice.dueDate) + " e ainda não recebemos o pagamento. Pode ter sido um lapso; agradecemos que regularize esta semana." + sign,
      en: "Friendly reminder. Invoice " + invoice.no + " (" + eur(invoice.amount) + ") fell due on " + ptDate(invoice.dueDate) + ". It may be an oversight; please settle it this week.",
    };
  }
  if (stage === 2) {
    return {
      pt: head + "A fatura " + invoice.no + " (" + eur(invoice.amount) + ") está em atraso há " + days + " dias. Solicitamos o pagamento até ao fim da próxima semana. Informamos que, nos termos do DL 62/2013, são devidos juros de mora à taxa legal (10,40%), já em " + eur(owed.interest) + ", e a indemnização fixa de " + eur(owed.compensation) + "." + sign,
      en: "Firm reminder. " + days + " days late. Pay by the end of next week; statutory late interest (10.40%, now " + eur(owed.interest) + ") and the " + eur(owed.compensation) + " fixed compensation are due under DL 62/2013.",
    };
  }
  return {
    pt: head + "Apesar dos nossos contactos anteriores, a fatura " + invoice.no + " continua por pagar, com " + days + " dias de atraso. O valor em dívida é " + eur(owed.total) + " (capital " + eur(invoice.amount) + ", juros " + eur(owed.interest) + ", indemnização " + eur(owed.compensation) + "). Se não for regularizado em 8 dias, recorreremos ao procedimento de injunção." + sign,
    en: "Final notice before injunção. " + days + " days late; total owed " + eur(owed.total) + ". If unpaid in 8 days, the customer will file an injunção.",
  };
}

// Court fee (taxa de justiça) for an injunção, RCP Tabela II, standard column.
// UC = €102 in 2026: Lei 73-A/2025 (OE 2026) art. 242.º keeps the 2025 value in force.
// Source: docs/research/late-payment-recovery.md.
export const UC_EUR = 102;
export function courtFee(claimValue) {
  const ucs = claimValue <= 5000 ? 0.5 : claimValue <= 15000 ? 1 : 1.5;
  return Math.round(ucs * UC_EUR * 100) / 100;
}

/**
 * The claim lines of the official requerimento de injunção (Portaria 21/2020):
 * capital, interest since the day after the due date, the court fee paid, other
 * amounts (the fixed compensation), and the amount requested, which is their sum.
 */
export function injuncaoClaim(invoice, days) {
  const owed = statutoryInterest(invoice.amount, days);
  const from = new Date(invoice.dueDate + "T00:00:00Z");
  from.setUTCDate(from.getUTCDate() + 1);
  const fee = courtFee(owed.total);
  return {
    capital: invoice.amount, interest: owed.interest, interestFrom: from.toISOString().slice(0, 10),
    fee, other: owed.compensation, total: round2(owed.total + fee),
  };
}

/** Draft "short statement of facts" for the requerimento; the creditor edits it. */
export function factsDraft({ customer, client, invoice, days, reminded }) {
  return (
    "A requerente forneceu bens ou serviços à requerida e emitiu a fatura n.º " + invoice.no +
    ", em " + ptDate(invoice.issueDate) + ", no valor de " + eur(invoice.amount) +
    ", com vencimento em " + ptDate(invoice.dueDate) + ". A requerida não pagou, encontrando-se em mora há " + days +
    " dias" + (reminded ? ", apesar de interpelada" : "") + ". Trata-se de uma transação comercial abrangida pelo Decreto-Lei n.º 62/2013, pelo que são devidos juros de mora à taxa legal e a indemnização fixa de " +
    eur(FIXED_COMPENSATION_EUR) + "."
  );
}
