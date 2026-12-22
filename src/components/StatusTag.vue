<script setup>
defineProps({ state: Number })
</script>
<template>
  <span class="tag" :class="'s' + state"><i />{{ t(states[state]) }}</span>
</template>
