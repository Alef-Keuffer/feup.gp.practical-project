<!-- Citation footer and page number: each slide sets `footer` in its frontmatter. -->
<template>
  <footer v-if="$frontmatter.footer" class="absolute bottom-3 left-14 right-24 text-[15px] opacity-60">{{ $frontmatter.footer }}</footer>
  <div class="absolute bottom-3 right-14 text-[15px] opacity-60">{{ $page }}</div>
</template>
