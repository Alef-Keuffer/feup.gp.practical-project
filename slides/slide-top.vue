<!-- The graded item a slide delivers, above its title: each slide sets `graded` in its frontmatter (slides/graded.mjs). -->
<script setup>
import { eyebrow } from './graded.mjs'
</script>

<template>
  <div v-if="eyebrow($frontmatter)" class="eyebrow absolute top-2 left-14 right-14">{{ eyebrow($frontmatter) }}</div>
</template>
