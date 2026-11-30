# Repo cleanup to the chosen idea

Grilling session, 2026-11-30. Goal: keep only what the chosen idea needs, in as few documents as possible.

## Decisions

1. **Rejected ideas are deleted, not summarised.** The compliance, public-funding and clinic no-shows material and the idea-shortlist handoff are removed. The docs do not list alternatives considered: choosing the idea is not part of the deliverable. Git history keeps the files.
2. **The handoffs are merged into one product doc.** Everything in them about late-payment recovery moves to `docs/product.md` (competitor source URLs, the defensibility test, research caveats). Session narration and suggested skills are dropped. The selection criteria stay.
3. **The research stays a separate, sourced reference.** `docs/research/late-payment-recovery.md` keeps its numbered citations and UNVERIFIED list; the product doc links to it.
4. **The Markdown assignment is the one agents read.** `docs/assets/assignment.pdf` stays as the original.
5. **"Late-payment recovery" is the canonical name; "debt collection" is avoided.** Under Lei 10/2024, collecting on a creditor's behalf (third-party collection) is reserved to lawyers, *solicitadores* and *art. 9.º sociedades*, and advertising it without that status is an offence. The glossary defines late-payment recovery, escalation and third-party collection.
6. **Whose name a message carries does not decide who acts.** A vendor that writes and sends demand letters for a client under the client's name is still acting for a third party. What keeps the product self-service is that the creditor decides, approves and sends.
7. **AI negotiation with the debtor is an open decision.** It is recorded in the product doc with its legal limits, for a later product grilling.
8. **An *art. 9.º* subsidiary is a possible Later option, not a commitment.** It is the only legal route to third-party collection and a success fee.
9. **The main doc is renamed `docs/product.md`.** The README lists only files that exist.
10. **No ADR yet.** The legal constraints have not been grilled with the group, so they are not settled trade-offs.

## Left alone

- The group's Google Drive folder, which holds its own copies of the handoffs and research.
