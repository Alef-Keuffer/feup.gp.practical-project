<!-- The index backup: each graded item with the slides that deliver it, read from every slide's frontmatter (slides/graded.mjs). -->
<script setup>
import { computed } from 'vue'
import { gradedParts } from '../graded.mjs'

const parts = computed(() => gradedParts($slidev.nav.slides.map(s => ({ no: s.no, frontmatter: s.meta.slide.frontmatter }))))
</script>

<template>
  <div class="graded-index">
    <table v-for="[part, items] of parts" :key="part">
      <thead><tr><th>{{ part }}</th><th>Slides</th></tr></thead>
      <tbody><tr v-for="row of items" :key="row.item"><td>{{ row.item }}</td><td>{{ row.slides || '—' }}</td></tr></tbody>
    </table>
  </div>
</template>
