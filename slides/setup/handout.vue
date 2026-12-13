<!-- One A4 portrait page per slide, main and backup alike: the slide on top, its notes below. Notes that overflow run onto the next page.
     It reuses Slidev's print internals; `slides/export-handout.mjs` fails the build if a Slidev bump stops it drawing every slide. -->
<script setup lang="ts">
import { provideLocal, useStyleTag } from '@vueuse/core'
import { computed } from 'vue'
import { useNav } from '@slidev/client/composables/useNav.ts'
import { injectionSlideScale } from '@slidev/client/constants.ts'
import { slideHeight, slideWidth } from '@slidev/client/env.ts'
import NoteDisplay from '@slidev/client/internals/NoteDisplay.vue'
import PrintSlide from '@slidev/client/internals/PrintSlide.vue'

const { slides } = useNav()

// A4 is 210 mm wide; less the side margins, at 96 px per inch.
const marginMm = 15
const boxWidth = (210 - 2 * marginMm) / 25.4 * 96
const scale = computed(() => boxWidth / slideWidth.value)
provideLocal(injectionSlideScale, scale)

useStyleTag(`
@page { size: A4 portrait; margin: ${marginMm}mm; }
* { -webkit-print-color-adjust: exact; }
html, html body, html #app, html #page-root { height: auto; overflow: auto !important; }
`)
</script>

<template>
  <div id="page-root">
    <section v-for="route of slides" :key="route.no" class="handout-slide">
      <div class="handout-image" :style="{ width: `${boxWidth}px`, height: `${slideHeight * scale}px` }">
        <div :style="{ transform: `scale(${scale})`, transformOrigin: 'top left' }">
          <PrintSlide :route="route" />
        </div>
      </div>
      <NoteDisplay :note-html="route.meta?.slide?.noteHTML" class="handout-notes max-w-full" />
    </section>
  </div>
</template>

<style>
.handout-slide + .handout-slide { break-before: page; }
.handout-image { break-inside: avoid; overflow: hidden; outline: 1px solid #ccc; margin-bottom: 8mm; }
/* PrintSlide breaks the page after each slide; here the notes follow it on the same page. */
.handout-image .print-slide-container { break-after: auto; }
.handout-notes { overflow: visible; }
</style>
