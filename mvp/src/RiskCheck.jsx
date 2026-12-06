import { useState } from "react";
import { isValidNif, riskCheck } from "./logic.js";
import { registry, invoices } from "./data.js";

const EXAMPLES = [
  ["501234560", "Established company"],
  ["502345675", "Construction, late filer"],
  ["513456783", "Young company"],
  ["504567896", "Insolvency notice"],
  ["223456780", "Sole trader"],
];

export default function RiskCheck({ nif, onNif, today }) {
  const [draft, setDraft] = useState(nif);
  const run = (value) => { setDraft(value); onNif(value); };
  const submit = () => run(draft.trim());

  return (
    <>
      <div className="card">
        <h2>Before you sign: check a prospective client</h2>
        <p className="muted">Enter the client's NIF. You get a risk level and a recommended action for the terms of the deal.</p>
        <div className="row">
          <input
            type="text" inputMode="numeric" maxLength={9} placeholder="NIF, 9 digits" aria-label="NIF"
            value={draft} onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && submit()}
          />
          <button className="primary" onClick={submit}>Check</button>
        </div>
        <div className="row" style={{ marginTop: 10 }}>
          <span className="muted">Try:</span>
          {EXAMPLES.map(([n, label]) => <button key={n} className="chip" onClick={() => run(n)}>{label}</button>)}
        </div>
      </div>
      {nif && (isValidNif(nif)
        ? <Result nif={nif} today={today} />
        : <p className="error">That is not a valid NIF: it needs 9 digits and a correct check digit.</p>)}
    </>
  );
}

function Result({ nif, today }) {
  const profile = registry[nif];
  const history = invoices.filter((i) => i.clientNif === nif && i.paidDate);
  const r = riskCheck(nif, profile, history, today);
  const name = profile ? profile.name : "NIF " + nif;

  if (r.noData) {
    return (
      <div className="card">
        <h2>{name}</h2>
        <p>No record for this NIF in the demo data. At launch the check uses public sources; here, try one of the examples above.</p>
      </div>
    );
  }

  if (r.kind === "sole-trader") {
    return (
      <div className="card">
        <h2>{name}</h2>
        <span className="tag">Sole trader: no risk level</span>
        <p className="muted">{r.reasonNoLevel}</p>
        <table><tbody>
          {r.facts.map((f) => <tr key={f.label}><td>{f.label}</td><td>{f.value}</td></tr>)}
        </tbody></table>
      </div>
    );
  }

  return (
    <div className="card">
      <h2>{name}</h2>
      <div className="row">
        <span className={"level " + r.level}>{r.level} risk</span>
        <span className="muted">score {r.score}/100</span>
      </div>
      <div className="reco">
        <strong>Recommended action: {r.recommended.title}</strong>
        <p>{r.recommended.terms}</p>
        <p className="muted">Clause to add: {r.recommended.clause}</p>
      </div>
      <h2 style={{ marginTop: 20 }}>Why</h2>
      <table><tbody>
        {r.factors.map((f) => (
          <tr key={f.label}>
            <td>{f.label}<div className="muted">{f.detail}</div></td>
            <td className="num">+{f.points}</td>
          </tr>
        ))}
        {r.facts.map((f) => <tr key={f.label}><td>{f.label}</td><td className="num">{f.value}</td></tr>)}
      </tbody></table>
      <p className="muted">Demo model: transparent rules over synthetic public-register data. Every point above is explainable.</p>
    </div>
  );
}
