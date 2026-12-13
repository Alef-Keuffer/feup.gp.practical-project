<!-- The index backup: each graded item with the slides that deliver it, read from every slide's frontmatter (slides/graded.mjs). -->
<script setup>
import { computed } from 'vue'
import { gradedIndex } from '../graded.mjs'

const rows = computed(() => gradedIndex($slidev.nav.slides.map(s => ({ no: s.no, frontmatter: s.meta.slide.frontmatter }))))
// The first 12 items are the Deliverables part, the last 8 the Application of course content part.
const parts = computed(() => [['Deliverables · 75%', rows.value.slice(0, 12)], ['Application of course content · 25%', rows.value.slice(12)]])
</script>

<template>
  <div class="graded-index">
    <table v-for="[part, items] of parts" :key="part">
      <thead><tr><th>{{ part }}</th><th>Slides</th></tr></thead>
      <tbody><tr v-for="row of items" :key="row.item"><td>{{ row.item }}</td><td>{{ row.slides }}</td></tr></tbody>
    </table>
  </div>
</template>
