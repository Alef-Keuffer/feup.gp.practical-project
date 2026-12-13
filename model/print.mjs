// Prints the figures as JSON for report/figures.lua.
import { figures } from './figures.mjs'

process.stdout.write(JSON.stringify(figures))
