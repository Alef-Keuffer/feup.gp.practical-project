import { useState } from "react";
import { LATE_INTEREST_RATE, daysLate, eur, ptDate, reminderDraft, reminderStage, statutoryInterest } from "./logic.js";
import { customer, invoices } from "./data.js";
import { clientOf } from "./Invoices.jsx";
import InjuncaoSheet from "./InjuncaoSheet.jsx";

const rate = (LATE_INTEREST_RATE * 100).toFixed(2);

export default function Case({ selected, log, today, onBack, onSent }) {
  const inv = invoices.find((i) => i.no === selected);
  if (!inv) {
    return (
      <div className="card">
        <p>Pick an overdue invoice in step 2 first.</p>
        <button className="secondary" onClick={onBack}>Go to invoices</button>
      </div>
    );
  }
  return <CaseBody key={inv.no} inv={inv} sent={log[inv.no] || []} today={today} onSent={onSent} />;
}

function CaseBody({ inv, sent, today, onSent }) {
  const client = clientOf(inv.clientNif);
  const days = daysLate(inv.dueDate, today, inv.paidDate);
  const owed = statutoryInterest(inv.amount, days);
  const stage = reminderStage(days);
  const draft = reminderDraft(stage, { customer, client, invoice: inv, days });

  const [text, setText] = useState(draft.pt);
  const [copied, setCopied] = useState(false);
  const [sheet, setSheet] = useState(false);

  const copy = async () => {
    try { await navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 1500); } catch { /* user can select the text */ }
  };
  const mail = () => {
    const body = text.replace(/^Assunto:.*\n\n/, "");
    location.href = `mailto:${client.email}?subject=${encodeURIComponent("Fatura " + inv.no + " em atraso")}&body=${encodeURIComponent(body)}`;
  };

  return (
    <>
      <div className="card">
        <h2>{inv.no} · {client.name}</h2>
        <p className="muted">Due {ptDate(inv.dueDate)} · {days} days late</p>
        <table><tbody>
          <tr><td>Invoice amount</td><td className="num">{eur(inv.amount)}</td></tr>
          <tr><td>Statutory interest ({rate}% a year, {days} days)</td><td className="num">{eur(owed.interest)}</td></tr>
          <tr><td>Fixed compensation (DL 62/2013)</td><td className="num">{eur(owed.compensation)}</td></tr>
          <tr className="total"><td>Owed today</td><td className="num">{eur(owed.total)}</td></tr>
        </tbody></table>
      </div>

      <div className="card">
        <h2>Reminder {stage} of 3: draft for you to approve</h2>
        <p className="muted">Edit anything. Nothing is sent until you send it from your own email.</p>
        <textarea value={text} onChange={(e) => setText(e.target.value)} aria-label="Reminder draft" />
        <details><summary>English gloss</summary><p>{draft.en}</p></details>
        <div className="row" style={{ marginTop: 12 }}>
          <button className="secondary" onClick={copy}>{copied ? "Copied" : "Copy"}</button>
          <button className="secondary" onClick={mail}>Open in my email</button>
          <button className="primary" onClick={() => onSent(inv.no, { stage, at: new Date().toISOString() })}>I sent it</button>
        </div>
        {sent.length > 0 && (
          <ul className="timeline" style={{ marginTop: 12 }}>
            {sent.map((s) => <li key={s.at}>Reminder {s.stage} sent by you on {new Date(s.at).toLocaleString("pt-PT")}</li>)}
          </ul>
        )}
      </div>

      <div className="card">
        <h2>Next step: injunção</h2>
        <p className="muted">
          The creditor files the injunção itself, on paper. This prints a sheet with every field prefilled so you can copy it onto the official form.
        </p>
        <button className="primary" disabled={days < 30} onClick={() => setSheet(true)}>Prepare injunção sheet</button>
        {days < 30 && <span className="muted" style={{ marginLeft: 10 }}>Available once an invoice is 30 days late.</span>}
      </div>

      {sheet && <InjuncaoSheet inv={inv} client={client} days={days} owed={owed} sent={sent} today={today} onDone={() => setSheet(false)} />}
    </>
  );
}
