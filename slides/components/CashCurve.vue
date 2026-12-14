<!-- The Go/No-go chart (ADR-0009): the 36-month cumulative cash curve, the first tranche shaded, the two gates, and both stop paths.
     <CashCurve :labels="{ tranche: 'Year 1 ask', base: 'Both gates pass', delayed: 'if 2028 goes badly', gate1Stop: 'Stop at Gate 1', gate2Stop: 'Stop at Gate 2' }" />
     Every path comes from `cashPaths` in model/figures.mjs (ADR-0006); the deck writes any figure in a label as a placeholder.
     Each gate's line runs down to where its stop path starts. Colour by meaning: the tranche is our ask (blue), the stop paths
     are lost money (vermilion, dashed), the curves are ink; each coloured mark is also labelled. -->
<script setup lang="ts">
import { cashPaths as modelPaths, signedEurK } from '../../model/figures.mjs'

defineProps<{ labels: { tranche: string, base: string, delayed: string, gate1Stop: string, gate2Stop: string } }>()

type Point = [month: number, cash: number]
type Path = Point[]
const paths = modelPaths as Record<'base' | 'delayed' | 'gate1Stop' | 'gate2Stop', Path>
// Pixel geometry: the plot area inside a 780 × 470 SVG, with room on the left for the axis and below for the years.
const W = 780, H = 470, LEFT = 92, RIGHT = 772, TOP = 40, BOTTOM = 400
const TICK = 200_000
const lastPoint = (path: Path) => path.at(-1)!
const months = lastPoint(paths.base)[0]
const lowestTick = Math.floor(Math.min(...Object.values(paths).flat().map(([, c]) => c)) / TICK) * TICK // at or below every point
const x = (month: number) => LEFT + (month / months) * (RIGHT - LEFT)
const y = (cash: number) => TOP + (cash / lowestTick) * (BOTTOM - TOP)
const line = (path: Path) => path.map(([m, c], i) => `${i ? 'L' : 'M'} ${x(m).toFixed(1)} ${y(c).toFixed(1)}`).join(' ')
const ticks = Array.from({ length: -lowestTick / TICK + 1 }, (_, i) => -i * TICK)
const tickLabel = (c: number) => c === 0 ? '0' : signedEurK(c)
const years = Array.from({ length: months / 12 }, (_, i) => 2027 + i)
const gates = [paths.gate1Stop[0], paths.gate2Stop[0]] // where each stop path leaves its curve
const capped1 = Math.min(...paths.gate1Stop.map(([, c]) => c))
const capped2 = Math.min(...paths.gate2Stop.map(([, c]) => c))
const delayedEnd = lastPoint(paths.delayed)
</script>

<template>
  <svg class="cash-curve" :viewBox="`0 0 ${W} ${H}`" :width="W" :height="H" role="img" aria-label="Cumulative cash over 2027 to 2029, with the two gates and the stop paths">
    <defs>
      <pattern id="tranche-hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <line x1="0" y1="0" x2="0" y2="10" style="stroke: var(--ours)" stroke-width="3" opacity="0.18" />
      </pattern>
    </defs>
    <rect :x="x(0)" :y="TOP" :width="x(12) - x(0)" :height="BOTTOM - TOP" fill="url(#tranche-hatch)" />
    <text :x="x(0) + 10" :y="BOTTOM - 14" class="label ours">{{ labels.tranche }}</text>

    <g v-for="t of ticks" :key="t">
      <line :x1="LEFT" :x2="RIGHT" :y1="y(t)" :y2="y(t)" :class="t === 0 ? 'axis' : 'grid'" />
      <text :x="LEFT - 10" :y="y(t) + 6" text-anchor="end" class="tick">{{ tickLabel(t) }}</text>
    </g>
    <text v-for="(year, i) of years" :key="year" :x="x(6 + 12 * i)" :y="BOTTOM + 30" text-anchor="middle" class="tick">{{ year }}</text>

    <g v-for="([m, c], i) of gates" :key="m">
      <line :x1="x(m)" :x2="x(m)" :y1="TOP - 22" :y2="y(c)" class="gate" />
      <text :x="x(m)" :y="TOP - 28" text-anchor="middle" class="label strong">Gate {{ i + 1 }}</text>
    </g>

    <path :d="line(paths.delayed)" class="delayed" />
    <text :x="x(delayedEnd[0] - 1)" :y="y(delayedEnd[1]) + 8" text-anchor="end" class="label muted">{{ labels.delayed }}</text>
    <path :d="line(paths.base)" class="base" />
    <text :x="x(36)" :y="y(lastPoint(paths.base)[1]) - 14" text-anchor="end" class="label strong">{{ labels.base }}</text>

    <path :d="line(paths.gate1Stop)" class="stop" />
    <text :x="x(36)" :y="y(capped1) - 10" text-anchor="end" class="label late">{{ labels.gate1Stop }}</text>
    <path :d="line(paths.gate2Stop)" class="stop" />
    <text :x="x(36)" :y="y(capped2) + 26" text-anchor="end" class="label late">{{ labels.gate2Stop }}</text>
    <circle v-for="[m, c] of gates" :key="m" :cx="x(m)" :cy="y(c)" r="6" class="stop-start" />
  </svg>
</template>

<style scoped>
.cash-curve { overflow: visible; font-size: 18px; }
.tick { font-family: 'IBM Plex Mono', monospace; fill: var(--muted); }
.label { fill: var(--ink); }
.label.strong { font-weight: 700; }
.label.muted { fill: var(--muted); font-style: italic; }
.label.late { fill: var(--late); font-weight: 700; }
.label.ours { fill: var(--ours); font-weight: 700; }
.axis { stroke: var(--ink); stroke-width: 1.5; }
.grid { stroke: var(--rule); stroke-width: 1; }
.gate { stroke: var(--ink); stroke-width: 1.5; stroke-dasharray: 2 4; }
.base { fill: none; stroke: var(--ink); stroke-width: 3.5; stroke-linejoin: round; }
.delayed { fill: none; stroke: var(--muted); stroke-width: 2.5; stroke-dasharray: 8 5; opacity: 0.8; }
.stop { fill: none; stroke: var(--late); stroke-width: 3; stroke-dasharray: 9 6; }
.stop-start { fill: var(--paper); stroke: var(--late); stroke-width: 3; }
</style>
