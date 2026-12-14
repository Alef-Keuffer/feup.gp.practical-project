<!-- A status stamp: <Stamp tone="go">CONDITIONAL GO</Stamp>, <Stamp tone="stop">STOP</Stamp>, <Stamp tone="go">PAGO</Stamp>.
     The tone is the colour's meaning (ADR-0009): stop (vermilion), go (bluish-green), ours (blue), ink by default. The word is the second cue. -->
<script setup lang="ts">
defineProps<{ tone?: 'stop' | 'go' | 'ours' | 'ink' }>()
</script>

<template>
  <span class="stamp" :class="tone"><slot /></span>
</template>
