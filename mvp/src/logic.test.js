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

test("risk levels for the demo sociedades", () => {
  const lvl = (nif) => L.riskCheck(nif, D.registry[nif], D.invoices.filter((i) => i.clientNif === nif && i.paidDate), today).level;
  assert.equal(lvl("501234560"), "Low");
  assert.equal(lvl("502345675"), "Medium");
  assert.equal(lvl("513456783"), "Medium");
  assert.equal(lvl("504567896"), "High");
});

test("a sole trader never gets a risk level (ADR-0002)", () => {
  const r = L.riskCheck("223456780", D.registry["223456780"], [], today);
  assert.equal(r.level, null);
  assert.equal(r.recommended, null);
  assert.ok(r.facts.length >= 2);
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
