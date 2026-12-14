// The deck's styles, in order. The deck has no theme (ADR-0009), so Slidev's base layout styles (padding, headings,
// lists, tables) come first, imported from here because UnoCSS expands their `@apply` only in a module of their own.
// The ledger identity comes after, so it wins.
import '@slidev/client/styles/layouts-base.css'
import './style.css'
