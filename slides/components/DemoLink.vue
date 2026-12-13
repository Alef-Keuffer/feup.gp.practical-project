<script setup>
// Only the built site includes mvp/. Slidev exports the PDFs from a dev server.
const local = import.meta.env.PROD
const production = 'https://alef-keuffer.github.io/feup.gp.practical-project/mvp/'
</script>

<template>
  <a :href="local ? './mvp/' : production" target="_blank" rel="noopener">
    <template v-if="local">Open the live demo</template>
    <template v-else>alef-keuffer.github.io/<wbr>feup.gp.practical-project/mvp/</template>
  </a>
</template>
