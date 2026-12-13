import { daysLate, eur, ptDate } from "./logic.js";
import { invoices, registry } from "./data.js";

export const clientOf = (nif) => registry[nif] || { name: "Client " + nif, address: "", email: "" };
const status = (inv, today) => (inv.paidDate ? "paid" : new Date(inv.dueDate) > today ? "not due" : "overdue");

export default function Invoices({ imported, today, onImport, onOpenCase }) {
  if (!imported) {
    return (
      <div className="card">
        <h2>Bring in your invoices</h2>
        <p className="muted">
          We read invoices from the tool you already use; we do not replace it. The sample below stands in for a SAF-T PT export from your invoicing software.
        </p>
        <button className="primary" onClick={onImport}>Import sample export ({invoices.length} invoices)</button>
      </div>
    );
  }

  const open = invoices.filter((i) => !i.paidDate);
  const lateTotal = open.filter((i) => status(i, today) === "overdue").reduce((s, i) => s + i.amount, 0);

  return (
    <div className="card">
      <h2>Open invoices</h2>
      <p className="muted">{eur(lateTotal)} is overdue. Open a case to see what is owed and send a reminder.</p>
      <table>
        <thead><tr><th>Invoice</th><th>Client</th><th>Due</th><th>Days late</th><th className="num">Amount</th><th></th></tr></thead>
        <tbody>
          {open.map((inv) => {
            const overdue = status(inv, today) === "overdue";
            return (
              <tr key={inv.no}>
                <td>{inv.no}</td>
                <td>{clientOf(inv.clientNif).name}</td>
                <td>{ptDate(inv.dueDate)}</td>
                <td>{overdue ? <span className="tag late">{daysLate(inv.dueDate, today)} days</span> : <span className="tag soon">not due</span>}</td>
                <td className="num">{eur(inv.amount)}</td>
                <td>{overdue && <button className="secondary" onClick={() => onOpenCase(inv.no)}>Open case</button>}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
