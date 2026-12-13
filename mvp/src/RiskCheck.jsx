import { useState } from "react";
import { isValidNif, riskCheck } from "./logic.js";
import { registry, invoices } from "./data.js";

const EXAMPLES = [
  ["501234560", "No red flag"],
  ["502345675", "Pays you late"],
  ["513456783", "PER notice"],
  ["504567896", "Insolvency notice"],
  ["223456780", "Sole trader"],
];

export default function RiskCheck({ nif, onNif }) {
  const [draft, setDraft] = useState(nif);
  const run = (value) => { setDraft(value); onNif(value); };
  const submit = () => run(draft.trim());

  return (
    <>
      <div className="card">
        <h2>Before you sign: check a prospective client</h2>
        <p className="muted">Enter the client's NIF. You get the red flags we find, each with its source, and a recommended action for the terms of the deal.</p>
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
        ? <Result nif={nif} />
        : <p className="error">That is not a valid NIF: it needs 9 digits and a correct check digit.</p>)}
    </>
  );
}

function Result({ nif }) {
  const profile = registry[nif];
  const history = invoices.filter((i) => i.clientNif === nif && i.paidDate);
  const r = riskCheck(nif, profile, history);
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
        <span className="tag">Sole trader: no recommended action</span>
        <p className="muted">{r.reasonNoAction}</p>
        <Facts facts={r.facts} />
      </div>
    );
  }

  return (
    <div className="card">
      <h2>{name}</h2>
      <div className="reco">
        <strong>Recommended action: {r.recommended.title}</strong>
        <p>{r.recommended.terms}</p>
        <p className="muted">Clause to add: {r.recommended.clause}</p>
      </div>
      <h2 style={{ marginTop: 20 }}>Why</h2>
      <ul>{r.recommended.reasons.map((x) => <li key={x}>{x}</li>)}</ul>
      <Facts facts={r.facts} />
      <p className="muted">Demo model: fixed rules over synthetic data. No score and no risk level: a red flag changes the action, the sector benchmark is context only.</p>
    </div>
  );
}

function Facts({ facts }) {
  return (
    <table><tbody>
      {facts.map((f) => (
        <tr key={f.label}>
          <td>{f.label}<div className="muted">Source: {f.source}</div></td>
          <td className="num">{f.value}{f.redFlag && <> <span className="tag late">Red flag</span></>}</td>
        </tr>
      ))}
    </tbody></table>
  );
}
