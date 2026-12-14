<!-- The invoice timeline, the deck's motif (ADR-0009): deal → invoice → due → paid, in inline SVG.
     <InvoiceTimeline :ranges="[{ from: 'due', to: 'paid', tone: 'stop', hatch: true }]" :marks="[{ at: 'invoice', tone: 'ours', label: 'SAF-T' }]">
     A position is a stop's name or a percentage of the width. The tone is the colour's meaning, as on Stamp.vue; a coloured
     range or mark needs a second cue (its hatch, its label, or text beside it). The root sets --deal, --invoice, --due and
     --paid to each stop's position, so the `above` and default slots can line text up with the stops. -->
<script setup lang="ts">
import { useId } from 'vue'

type Stop = 'deal' | 'invoice' | 'due' | 'paid'
type Tone = 'stop' | 'go' | 'ours' | 'ink'
type At = Stop | number
withDefaults(defineProps<{
  ranges?: { from: At, to: At, tone?: Tone, hatch?: boolean }[]
  marks?: { at: At, tone?: Tone, label?: string }[]
}>(), { ranges: () => [], marks: () => [] })

const STOPS: Record<Stop, number> = { deal: 4, invoice: 25, due: 46, paid: 96 }
const NAMES: Record<Stop, string> = { deal: 'Deal', invoice: 'Invoice', due: 'Due', paid: 'Paid' }
const COLOUR: Record<Tone, string> = { stop: 'var(--late)', go: 'var(--paid)', ours: 'var(--ours)', ink: 'var(--ink)' }
const x = (at: At) => typeof at === 'number' ? at : STOPS[at]
const pc = (n: number) => `${n}%`
const colour = (tone: Tone = 'ink') => COLOUR[tone]
const uid = useId() // one hatch pattern per tone and timeline, so several timelines can share a slide
const hatchId = (tone: Tone = 'ink') => `${uid}-hatch-${tone}`
const vars = Object.fromEntries(Object.entries(STOPS).map(([stop, at]) => [`--${stop}`, pc(at)]))
const LINE_Y = 46
</script>

<template>
  <div class="invoice-timeline" :style="vars">
    <slot name="above" />
    <svg width="100%" height="96" role="img" aria-label="Invoice timeline: deal, invoice, due, paid">
      <defs>
        <pattern v-for="tone of ['stop', 'go', 'ours', 'ink'] as Tone[]" :id="hatchId(tone)" :key="tone" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="12" :style="{ stroke: colour(tone) }" stroke-width="4" opacity="0.45" />
        </pattern>
      </defs>
      <rect v-for="(r, i) of ranges" :key="`r${i}`" :x="pc(x(r.from))" :y="LINE_Y - 14" :width="pc(x(r.to) - x(r.from))" height="28"
        :style="{ fill: r.hatch ? `url(#${hatchId(r.tone)})` : colour(r.tone) }" />
      <line x1="0" :y1="LINE_Y" x2="100%" :y2="LINE_Y" style="stroke: var(--ink)" stroke-width="3" />
      <g v-for="(at, stop) of STOPS" :key="stop">
        <circle :cx="pc(at)" :cy="LINE_Y" r="8" style="fill: var(--ink)" />
        <text :x="pc(at)" :y="LINE_Y + 42" text-anchor="middle" class="stop-name">{{ NAMES[stop] }}</text>
      </g>
      <g v-for="(m, i) of marks" :key="`m${i}`">
        <circle :cx="pc(x(m.at))" :cy="LINE_Y" r="11" :style="{ fill: colour(m.tone), stroke: 'var(--paper)' }" stroke-width="3" />
        <text v-if="m.label" :x="pc(x(m.at))" :y="LINE_Y - 22" text-anchor="middle" class="mark-label" :style="{ fill: colour(m.tone) }">{{ m.label }}</text>
      </g>
    </svg>
    <slot />
  </div>
</template>
