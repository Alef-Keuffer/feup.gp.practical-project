<!-- Citation footer and page number: each slide sets `footer` in its frontmatter. -->
<template>
  <footer v-if="$frontmatter.footer" class="slide-foot absolute bottom-3 left-14 right-24 text-[15px]">{{ $frontmatter.footer }}</footer>
  <div class="slide-foot absolute bottom-3 right-14 text-[15px]">{{ $page }}</div>
</template>
