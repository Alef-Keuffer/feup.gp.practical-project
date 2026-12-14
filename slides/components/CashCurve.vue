<!-- The Go/No-go chart (ADR-0009): the 36-month cumulative cash curve, the first tranche shaded, the two gates, and both stop paths.
     <CashCurve :labels="{ tranche: 'Year 1 ask', base: 'Both gates pass', delayed: 'if 2028 goes badly', gate1Stop: 'Stop at Gate 1: lose €329k', gate2Stop: 'Stop at Gate 2: lose at most €685k' }" />
     Every path comes from `cashPaths` in model/figures.mjs (ADR-0006); the labels come from the deck, so their figures are placeholders.
     Colour by meaning: the tranche is our ask (blue), the stop paths are lost money (vermilion, dashed), the curves are ink;
     each coloured mark is also labelled. -->
<script setup lang="ts">
import { cashPaths } from '../../model/figures.mjs'

defineProps<{ labels: { tranche: string, base: string, delayed: string, gate1Stop: string, gate2Stop: string } }>()

type Path = [number, number][]
// Pixel geometry: the plot area inside a 780 × 440 SVG, with room on the left for the axis and below for the years.
const W = 780, H = 470, LEFT = 92, RIGHT = 772, TOP = 40, BOTTOM = 400
const TICK = 200_000
const all = Object.values(cashPaths as Record<string, Path>).flat()
const floor = Math.floor(Math.min(...all.map(([, c]) => c)) / TICK) * TICK // the lowest tick at or below every point
const x = (month: number) => LEFT + (month / 36) * (RIGHT - LEFT)
const y = (cash: number) => TOP + (cash / floor) * (BOTTOM - TOP)
const d = (path: Path) => path.map(([m, c], i) => `${i ? 'L' : 'M'} ${x(m).toFixed(1)} ${y(c).toFixed(1)}`).join(' ')
const ticks = Array.from({ length: -floor / TICK + 1 }, (_, i) => -i * TICK)
const tickLabel = (c: number) => c === 0 ? '0' : `−€${-c / 1000}k`
const end = (path: Path) => path.at(-1)!
const gate1 = cashPaths.gate1Stop[0] as [number, number]
const gate2 = cashPaths.gate2Stop[0] as [number, number]
const capped = Math.min(...(cashPaths.gate2Stop as Path).map(([, c]) => c))
const delayedEnd = end(cashPaths.delayed as Path)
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
    <text v-for="(year, i) of [2027, 2028, 2029]" :key="year" :x="x(6 + 12 * i)" :y="BOTTOM + 30" text-anchor="middle" class="tick">{{ year }}</text>

    <g v-for="(g, i) of [12, 24]" :key="g">
      <line :x1="x(g)" :x2="x(g)" :y1="TOP - 22" :y2="BOTTOM" class="gate" />
      <text :x="x(g)" :y="TOP - 28" text-anchor="middle" class="label strong">Gate {{ i + 1 }}</text>
    </g>

    <path :d="d(cashPaths.delayed as Path)" class="delayed" />
    <text :x="x(delayedEnd[0] - 1)" :y="y(delayedEnd[1]) + 8" text-anchor="end" class="label muted">{{ labels.delayed }}</text>
    <path :d="d(cashPaths.base as Path)" class="base" />
    <text :x="x(36)" :y="y(end(cashPaths.base as Path)[1]) - 14" text-anchor="end" class="label strong">{{ labels.base }}</text>

    <path :d="d(cashPaths.gate1Stop as Path)" class="stop" />
    <text :x="x(36)" :y="y(gate1[1]) - 10" text-anchor="end" class="label late">{{ labels.gate1Stop }}</text>
    <path :d="d(cashPaths.gate2Stop as Path)" class="stop" />
    <text :x="x(36)" :y="y(capped) + 26" text-anchor="end" class="label late">{{ labels.gate2Stop }}</text>
    <circle v-for="p of [gate1, gate2]" :key="p[0]" :cx="x(p[0])" :cy="y(p[1])" r="6" class="stop-start" />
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
