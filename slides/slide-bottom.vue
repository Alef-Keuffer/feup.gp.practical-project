<!-- Citation footer and page number: each slide sets `footer` in its frontmatter. -->
<!-- Each quoted backup title in the footer links to that backup (slides/backup-links.mjs); the text is unchanged. -->
<script setup>
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'
import { footerParts } from './backup-links.mjs'

const { $frontmatter, $slidev, $page } = useSlideContext()
const parts = computed(() => footerParts($frontmatter.footer ?? '', $slidev.nav.slides.map(s => ({ no: s.no, title: s.meta.slide.title }))))
</script>

<template>
  <footer v-if="$frontmatter.footer" class="slide-foot absolute bottom-3 left-14 right-24 text-[15px]"><template v-for="(part, i) of parts" :key="i"><Link v-if="part.to" :to="part.to">{{ part.text }}</Link><template v-else>{{ part.text }}</template></template></footer>
  <div class="slide-foot absolute bottom-3 right-14 text-[15px]">{{ $page }}</div>
</template>
