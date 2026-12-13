import { usePersistentState } from "./usePersistentState.js";
import RiskCheck from "./RiskCheck.jsx";
import Invoices from "./Invoices.jsx";
import Case from "./Case.jsx";

const TABS = [
  ["risk", "1. Risk check"],
  ["invoices", "2. Invoices"],
  ["case", "3. Case"],
];

export default function App() {
  const [state, setState] = usePersistentState("gp-mvp-state-v2", {
    tab: "risk", imported: false, selected: null, log: {}, nif: "",
  });
  const patch = (p) => setState((s) => ({ ...s, ...p }));
  const today = new Date();

  return (
    <>
      <div className="banner">Demo with synthetic data. Every company, person and figure is invented.</div>
      <header>
        <h1>Get paid on time <span>from the quote to the court</span></h1>
        <nav>
          {TABS.map(([id, label]) => (
            <button key={id} className={state.tab === id ? "active" : ""} onClick={() => patch({ tab: id })}>{label}</button>
          ))}
        </nav>
      </header>
      <main>
        {state.tab === "risk" && <RiskCheck nif={state.nif} onNif={(nif) => patch({ nif })} today={today} />}
        {state.tab === "invoices" && (
          <Invoices
            imported={state.imported} today={today}
            onImport={() => patch({ imported: true })}
            onOpenCase={(no) => patch({ selected: no, tab: "case" })}
          />
        )}
        {state.tab === "case" && (
          <Case
            selected={state.selected} log={state.log} today={today}
            onBack={() => patch({ tab: "invoices" })}
            onSent={(no, entry) => setState((s) => ({ ...s, log: { ...s.log, [no]: [...(s.log[no] || []), entry] } }))}
          />
        )}
      </main>
      <footer>
        You decide, approve and send every message. The product never contacts your client or negotiates for you, and takes no share of what you recover.
      </footer>
    </>
  );
}
