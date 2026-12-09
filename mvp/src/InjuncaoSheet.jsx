import { useEffect } from "react";
import { createPortal } from "react-dom";
import { LATE_INTEREST_RATE, courtFee, eur, factsDraft, ptDate } from "./logic.js";
import { customer } from "./data.js";

const BLANK = "______________________________";
const BOX = "☐";

/**
 * Print-only sheet laid out like the data the requerimento de injunção asks for
 * (DL 269/98, annex art. 10.º n.º 2). It is NOT the official form (Portaria
 * 21/2020): the creditor copies it onto that form. Fields we cannot know are
 * left blank or as empty boxes for the creditor to complete.
 */
export default function InjuncaoSheet({ inv, client, days, owed, sent, today, onDone }) {
  useEffect(() => {
    window.addEventListener("afterprint", onDone, { once: true });
    window.print();
    return () => window.removeEventListener("afterprint", onDone);
  }, [onDone]);

  const rate = (LATE_INTEREST_RATE * 100).toFixed(2);
  const fee = courtFee(owed.total);
  const reminders = sent.length
    ? sent.map((s) => `no. ${s.stage} on ${new Date(s.at).toLocaleDateString("pt-PT")}`).join("; ")
    : "None recorded";

  const sections = [
    ["1. Court (secretaria)", [
      ["Competent court", BLANK],
      ["Choose one", `${BOX} court of the place of performance   ${BOX} the debtor's domicile   ${BOX} Balcão Nacional de Injunções`],
    ]],
    ["2. Requerente (creditor)", [
      ["Name", customer.name], ["NIF", customer.nif], ["Address", customer.address],
      ["Email for notifications", customer.email],
      ["Address is a domicílio convencionado?", `${BOX} yes   ${BOX} no`],
    ]],
    ["3. Requerido (debtor)", [
      ["Name", client.name], ["NIF", inv.clientNif],
      ["Address for notification", client.address],
      ["Address is a domicílio convencionado?", `${BOX} yes   ${BOX} no`],
    ]],
    ["4. Short statement of facts (draft: edit it)", null],
    ["5. Claim", [
      ["Invoice", `${inv.no}, issued ${ptDate(inv.issueDate)}, due ${ptDate(inv.dueDate)}`],
      ["Capital", eur(inv.amount)],
      ["Interest due to " + today.toLocaleDateString("pt-PT"), `${eur(owed.interest)} (${rate}% a year, ${days} days)`],
      ["Other amounts: fixed compensation", `${eur(owed.compensation)} (DL 62/2013)`],
      ["Total claimed", eur(owed.total)],
      ["Taxa de justiça", `${eur(fee)} estimated, standard column of Tabela II. Check the current amount before paying.`],
      ["Transaction under DL 62/2013 (commercial)?", "Yes"],
    ]],
    ["6. Options", [
      ["If notification fails, send the case to distribution", `${BOX} yes   ${BOX} no`],
      ["Notification by agente de execução", `${BOX} yes   ${BOX} no`],
      ["Consumer contract with cláusulas contratuais gerais", `${BOX} yes   ${BOX} no`],
    ]],
    ["7. Signature", [
      ["Date", BLANK], ["Signature of the requerente", BLANK],
    ]],
  ];

  // Portal to <body>, outside #root, so print CSS can hide the app and show only this.
  return createPortal(
    <section className="sheet">
      <h2>Injunção: prefilled data sheet</h2>
      <p>
        Draft aid only, not the official form. Copy these values onto the official requerimento de injunção (Portaria 21/2020) and
        check it, and the court fee, before filing. The creditor files on paper and signs.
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
