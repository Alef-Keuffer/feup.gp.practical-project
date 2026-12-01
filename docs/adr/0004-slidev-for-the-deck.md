---
status: accepted
---

# Slidev for the deck

The deck moves from Marp to Slidev, with the `seriph` theme and bundled fonts. Marp's default theme gives no layouts or click-through steps for the "visual and straightforward slides" the assignment asks for. Its published site also renders blurry on a 2× screen, because the slide is stretched as a bitmap. CI builds fall back to Liberation Sans. And `--pdf-notes` puts a sticky-note icon on every PDF page. Slidev gives layouts, click steps (`v-click`), a presenter view synced across windows, and a drawing pen. The trade-offs:

- Speaker notes no longer travel inside `deck.pdf`. They go in a separate `deck-notes.pdf`.
- The Marp VS Code preview is gone. Previewing needs `npx slidev`.
- Slidev ships major versions often and pulls in Vue and Vite, so there are more dependency bumps to review.
- Once slides use Vue layouts and `v-click`, going back to Marp means rewriting them.

Decisions and details: [grilling record, 2026-12-01](../grilling/2026-12-01-slidev.md).

## Considered options

- **Stay on Marp, with our own theme, a bundled font and no `--pdf-notes`.** Rejected: this fixes the look, but there are still no click steps or layouts, and possibly still the blur. The blur most likely comes from Marp's WebKit polyfill.
- **Run Marp and Slidev side by side during the move.** Rejected: it doubles the CI and leaves two decks to keep in sync.
