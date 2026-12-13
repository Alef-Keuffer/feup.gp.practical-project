import test from "node:test";
import assert from "node:assert";
import * as L from "./logic.js";
import * as D from "./data.js";
const today = new Date();

test("NIF validation", () => {
  assert.ok(L.isValidNif("501234560"));
  assert.ok(!L.isValidNif("501234561"));
  assert.ok(!L.isValidNif("12345"));
  for (const nif of Object.keys(D.registry)) assert.ok(L.isValidNif(nif), nif);
  assert.ok(L.isValidNif(D.customer.nif));
});

test("NIF kind", () => {
  assert.equal(L.nifKind("501234560"), "sociedade");
  assert.equal(L.nifKind("223456780"), "sole-trader");
});

test("statutory interest: 10.40% simple, plus EUR 40, none when not late", () => {
  const r = L.statutoryInterest(1000, 365);
  assert.equal(r.interest, 104);
  assert.equal(r.compensation, 40);
  assert.equal(r.total, 1144);
  assert.deepEqual(L.statutoryInterest(1000, 0), { interest: 0, compensation: 0, total: 1000 });
});

test("days late is zero before the due date and counts to the payment date when paid", () => {
  assert.equal(L.daysLate("2026-01-10", new Date(2026, 0, 5)), 0);
  assert.equal(L.daysLate("2026-01-10", new Date(2026, 5, 1), "2026-01-25"), 15);
});

const check = (nif) => L.riskCheck(nif, D.registry[nif], D.invoices.filter((i) => i.clientNif === nif && i.paidDate));

test("a Citius notice on a sociedade gives payment in advance, and the fact names the procedure", () => {
  const r = check("504567896");
  assert.equal(r.recommended.title, "Ask for payment in advance");
  const notice = r.facts.find((f) => f.source === "Citius insolvency notice");
  assert.ok(notice.redFlag);
  assert.match(notice.value, /insolvency/i);
  assert.match(check("513456783").facts.find((f) => f.source === "Citius insolvency notice").value, /PER/);
  assert.equal(check("513456783").recommended.title, "Ask for payment in advance");
});

test("the customer's own late history with a sociedade gives a deposit and shorter terms", () => {
  const r = check("502345675");
  assert.equal(r.recommended.title, "Ask for a deposit and shorten the terms");
  assert.deepEqual(r.facts.filter((f) => f.redFlag).map((f) => f.source), ["Your invoices (SAF-T)"]);
  assert.match(r.recommended.reasons[0], /30 days late/);
  // 15 days late on average is not a red flag; it must be more than 15
  const onTime = L.riskCheck("502345675", D.registry["502345675"], [{ dueDate: "2026-01-10", paidDate: "2026-01-25" }]);
  assert.equal(onTime.recommended.title, "Standard terms");
});

test("a Citius notice outranks late history: payment in advance, both reasons listed", () => {
  const profile = { ...D.registry["502345675"], citiusNotice: { procedure: "PEVE", published: "2026-11-01" } };
  const r = L.riskCheck("502345675", profile, [{ dueDate: "2026-01-10", paidDate: "2026-03-10" }]);
  assert.equal(r.recommended.title, "Ask for payment in advance");
  assert.equal(r.recommended.reasons.length, 2);
  assert.match(r.recommended.reasons[0], /PEVE/);
});

test("with no red flag a sociedade gets standard terms plus the interest clause, and no score or level", () => {
  const r = check("501234560");
  assert.equal(r.recommended.title, "Standard terms");
  assert.match(r.recommended.clause, /statutory-interest/);
  assert.equal(r.recommended.reasons.length, 1);
  assert.ok(!("level" in r) && !("score" in r));
});

test("the sector benchmark is a sourced fact and changes no action", () => {
  const profile = { ...D.registry["501234560"], sectorCollectionDays: 365 };
  const r = L.riskCheck("501234560", profile, []);
  assert.equal(r.recommended.title, "Standard terms");
  const bench = r.facts.find((f) => f.source === "Sector benchmark: Banco de Portugal, Quadros do Setor (demo figure)");
  assert.equal(bench.value, "365 days");
  assert.equal(bench.redFlag, false);
});

test("every fact is tagged with its source", () => {
  for (const nif of Object.keys(D.registry)) for (const f of check(nif).facts) assert.ok(f.source, nif + " " + f.label);
});

test("a sole trader gets facts only, never an action (ADR-0002), even with a Citius notice", () => {
  const r = check("223456780");
  assert.equal(r.recommended, null);
  assert.ok(r.facts.length >= 2);
  const profile = { ...D.registry["223456780"], citiusNotice: { procedure: "insolvency", published: "2026-09-01" } };
  const n = L.riskCheck("223456780", profile, []);
  assert.equal(n.recommended, null);
  assert.match(n.facts.find((f) => f.source === "Citius insolvency notice").value, /Insolvency/);
  assert.ok(n.facts.every((f) => !f.redFlag));
});

test("reminders: stage by days late; stage 3 states the total owed", () => {
  assert.equal(L.reminderStage(0), null);
  assert.equal(L.reminderStage(10), 1);
  assert.equal(L.reminderStage(30), 2);
  assert.equal(L.reminderStage(80), 3);
  const inv = D.invoices[0], client = D.registry[inv.clientNif];
  const d = L.reminderDraft(3, { customer: D.customer, client, invoice: inv, days: 80 });
  assert.match(d.pt, /injunção/);
});

test("no copy claims third-party collection (ADR-0001)", () => {
  const inv = D.invoices[0], client = D.registry[inv.clientNif];
  for (const s of [1, 2, 3]) {
    const d = L.reminderDraft(s, { customer: D.customer, client, invoice: inv, days: 80 });
    assert.doesNotMatch(d.pt + d.en, /cobrança|debt collection|we collect/i);
  }
});

test("court fee follows Tabela II bands", () => {
  assert.equal(L.courtFee(2494.71), 51);
  assert.equal(L.courtFee(5000), 51);
  assert.equal(L.courtFee(5000.01), 102);
  assert.equal(L.courtFee(15000.01), 153);
});

test("facts draft names the invoice and DL 62/2013", () => {
  const inv = D.invoices[0], client = D.registry[inv.clientNif];
  const t = L.factsDraft({ customer: D.customer, client, invoice: inv, days: 80 });
  assert.match(t, new RegExp(inv.no));
  assert.match(t, /62\/2013/);
});

test("injunção claim lines follow the official form: capital, interest from the day after the due date, fee paid, other amounts, and their sum", () => {
  const c = L.injuncaoClaim({ amount: 2400, dueDate: "2026-09-24" }, 80);
  assert.deepEqual(c, { capital: 2400, interest: 54.71, interestFrom: "2026-09-25", fee: 51, other: 40, total: 2545.71 });
});
