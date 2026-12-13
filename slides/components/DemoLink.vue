<script setup>
// Only the built site includes mvp/. Slidev exports the PDFs from a dev server.
const hasBundledDemo = import.meta.env.PROD
const productionUrl = 'https://alef-keuffer.github.io/feup.gp.practical-project/mvp/'
</script>

<template>
  <a :href="hasBundledDemo ? './mvp/' : productionUrl" target="_blank" rel="noopener">
    <template v-if="hasBundledDemo">Open the live demo</template>
    <template v-else>alef-keuffer.github.io/<wbr>feup.gp.practical-project/mvp/</template>
  </a>
</template>
