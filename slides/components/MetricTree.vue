<!-- The metric tree (ADR-0009): initiative metrics → 2027 goals → the overall metric, joined by inline-SVG connectors.
     <MetricTree :initiatives="[{ name: 'Reminders', metric: '≥ 60% send one', goals: ['g1'] }]" :goals="[{ id: 'g1', name: 'G1 Value', targets: ['≥ 50% charge interest'] }]">
       the overall metric, in the default slot
     </MetricTree>
     Initiatives are listed top to bottom, one row each. A goal's box spans the rows of the initiatives whose last goal it is,
     so list them grouped by goal, an initiative with two goals at the top of its last goal's group. A groundwork goal is
     not a 2027 result: its box and its line to the overall metric are dashed. A goal's id is also its tag's class, so only
     g1, g2 and g3 are styled: the tag looks like its bars on the Roadmap slide (blue: our product), its name the second cue. -->
<script setup lang="ts">
import { computed } from 'vue'

type Goal = { id: string, name: string, targets: string[], groundwork?: boolean }
const props = defineProps<{
  initiatives: { name: string, metric: string, goals: string[] }[]
  goals: Goal[]
}>()

// Pixel geometry on the 1168px content width of the 1280px canvas: the initiatives, a gap for the lines, the goals, a gap, the overall metric.
const ROW = 54
const INIT_W = 470, LINK_GAP = 70, GOAL_W = 280, TRUNK_GAP = 56
const GOAL_X = INIT_W + LINK_GAP
const OVERALL_X = GOAL_X + GOAL_W + TRUNK_GAP
const height = computed(() => props.initiatives.length * ROW)
const mid = (row: number) => row * ROW + ROW / 2

const boxes = computed(() => props.goals.map(goal => {
  const rows = props.initiatives.flatMap((ini, i) => ini.goals.at(-1) === goal.id ? [i] : [])
  if (!rows.length) throw new Error(`MetricTree: goal ${goal.id} is no initiative's last goal, so it has no rows to span.`)
  const top = rows[0] * ROW + 4, bottom = (rows.at(-1)! + 1) * ROW - 4
  return { ...goal, top, height: bottom - top, centre: (top + bottom) / 2 }
}))
const box = (id: string) => {
  const found = boxes.value.find(b => b.id === id)
  if (!found) throw new Error(`MetricTree: an initiative names goal ${id}, which is not in goals.`)
  return found
}

// Elbow lines: out of each initiative row, down or up at its goal's own spine, into the goal's box; then from each box to the
// overall metric. One spine per goal, so an initiative with two goals visibly forks instead of joining one shared line.
const elbow = (x1: number, y1: number, x2: number, y2: number, turn = (x1 + x2) / 2) => `M ${x1} ${y1} H ${turn} V ${y2} H ${x2}`
const spine = (id: string) => INIT_W + LINK_GAP * (props.goals.findIndex(g => g.id === id) + 1) / (props.goals.length + 1)
const links = computed(() => props.initiatives.flatMap((ini, i) => ini.goals.map(id => elbow(INIT_W, mid(i), GOAL_X, box(id).centre, spine(id)))))
const trunks = computed(() => boxes.value.map(b => ({ d: elbow(GOAL_X + GOAL_W, b.centre, OVERALL_X, height.value / 2), dashed: b.groundwork })))
</script>

<template>
  <div class="metric-tree" :style="{ height: `${height}px` }">
    <svg :width="OVERALL_X" :height="height" role="img" aria-label="Metric tree: each initiative's metric leads to a 2027 goal, and each goal to the overall metric">
      <path v-for="(d, i) of links" :key="`l${i}`" :d="d" class="link" />
      <path v-for="(t, i) of trunks" :key="`t${i}`" :d="t.d" class="link" :stroke-dasharray="t.dashed ? '7 5' : undefined" />
    </svg>
    <div v-for="(ini, i) of initiatives" :key="ini.name" class="initiative" :style="{ top: `${i * ROW}px`, width: `${INIT_W}px`, height: `${ROW}px` }">
      <b>{{ ini.name }}</b><span>{{ ini.metric }}</span>
    </div>
    <div v-for="b of boxes" :key="b.id" class="goal" :class="{ groundwork: b.groundwork }" :style="{ top: `${b.top}px`, left: `${GOAL_X}px`, width: `${GOAL_W}px`, height: `${b.height}px` }">
      <span class="tag" :class="b.id">{{ b.name }}</span>
      <span v-for="t of b.targets" :key="t">{{ t }}</span>
    </div>
    <div class="overall" :style="{ left: `${OVERALL_X}px`, top: `${height / 2}px` }">
      <slot />
    </div>
  </div>
</template>
