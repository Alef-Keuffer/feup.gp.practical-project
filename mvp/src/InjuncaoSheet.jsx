import { useEffect } from "react";
import { createPortal } from "react-dom";
import { LATE_INTEREST_RATE, UC_EUR, eur, factsDraft, injuncaoClaim, ptDate } from "./logic.js";
import { customer } from "./data.js";

const BLANK = "______________________________";
const BOX = "☐";

/**
 * Print-only sheet that follows the official requerimento de injunção (Portaria
 * 21/2020) field by field, in the form's order, with its Portuguese labels. It
 * is NOT the form itself: the creditor copies it onto the official form. Fields
 * we cannot know are left blank or as empty boxes for the creditor to complete.
 */
export default function InjuncaoSheet({ inv, client, days, sent, onDone }) {
  useEffect(() => {
    window.addEventListener("afterprint", onDone, { once: true });
    window.print();
    return () => window.removeEventListener("afterprint", onDone);
  }, [onDone]);

  const rate = (LATE_INTEREST_RATE * 100).toFixed(2).replace(".", ",");
  const claim = injuncaoClaim(inv, days);
  const reminders = sent.length
    ? sent.map((s) => `no. ${s.stage} on ${new Date(s.at).toLocaleDateString("pt-PT")}`).join("; ")
    : "None recorded";
  const yesNo = `${BOX} Sim   ${BOX} Não`;

  const sections = [
    ["1. Secretaria", [
      ["Senhor Secretário de Justiça de", BLANK],
      ["Where you may file (guidance)", "the court of the place of performance, the debtor's domicile, or the Balcão Nacional de Injunções"],
    ]],
    ["2. Requerente", [
      ["Nome / Designação", customer.name], ["Endereço de correio eletrónico", customer.email],
      ["Domicílio, CP", customer.address], ["Telf. / Fax", BLANK], ["NIF", customer.nif],
      ["Mandatário", "Leave blank if you file without a lawyer"],
    ]],
    ["3. Requerido", [
      ["Nome / Designação", client.name], ["Endereço de correio eletrónico", client.email || BLANK],
      ["Domicílio, CP", client.address], ["Telf. / Fax / BI", BLANK], ["NIF", inv.clientNif],
    ]],
    ["4. Distribuição e notificação", [
      ["Apresentar à distribuição no caso de frustração da notificação do requerido", yesNo],
      ["Tribunal para distribuição", BLANK],
      ["Notificação a efetuar por agente de execução", yesNo],
      ["Notificação a efetuar por mandatário judicial", yesNo],
    ]],
    ["5. Quantia pedida", [
      ["Quantia (sum of the lines below)", eur(claim.total)],
      ["Capital", eur(claim.capital)],
      ["Juros de mora", `${eur(claim.interest)} à taxa de ${rate}%, desde ${ptDate(claim.interestFrom)} até à presente data`],
      ["Taxa de justiça paga", `${eur(claim.fee)}: Tabela II, standard column, UC = ${eur(UC_EUR)} (2026). Check the amount before paying.`],
      ["Outras quantias", `${eur(claim.other)} (indemnização fixa, DL 62/2013)`],
    ]],
    ["6. Causa", [
      ["Contrato de", "9. Fornecimento de bens ou serviços (check it)"],
      ["Origem do crédito: contrato n.º, data, período", BLANK],
      ["Invoice (for Obs.)", `${inv.no}, issued ${ptDate(inv.issueDate)}, due ${ptDate(inv.dueDate)}`],
    ]],
    ["7. Obs. / Descrição sumária (draft: edit it)", null],
    ["8. Declarações", [
      ["Obrigação emergente de transação comercial abrangida pelo DL 32/2003", "Não"],
      ["Obrigação emergente de transação comercial abrangida pelo DL 62/2013", "Sim"],
      ["Domicílio convencionado", yesNo],
      ["Contrato celebrado com consumidor", yesNo],
      ["Comportando cláusulas contratuais gerais", yesNo],
    ]],
    ["9. Assinatura", [
      ["Em (place), aos (date)", BLANK], ["O requerente", BLANK],
    ]],
  ];

  // Portal to <body>, outside #root, so print CSS can hide the app and show only this.
  return createPortal(
    <section className="sheet">
      <h2>Injunção: prefilled data sheet</h2>
      <p>
        Draft aid that follows the official requerimento de injunção (Portaria 21/2020) field by field; it is not the form itself.
        Copy these values onto the official form, check them and the court fee, then file on paper and sign.
      </p>
      {sections.map(([title, rows]) => (
        <div key={title} className="sheet-section">
          <h3>{title}</h3>
          {rows ? (
            <dl>{rows.map(([k, v]) => <div key={k} style={{ display: "contents" }}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          ) : (
            <p>{factsDraft({ customer, client, invoice: inv, days, reminded: sent.length > 0 })}</p>
          )}
        </div>
      ))}
      <p className="muted">Reminders sent by the requerente, for your records (not a field of the form): {reminders}.</p>
    </section>,
    document.body
  );
}
