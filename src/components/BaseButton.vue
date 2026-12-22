<script setup>
import { ref } from 'vue'
import { LoaderCircle } from '@lucide/vue'
import { ask, t } from '../store'
const p = defineProps({ action: Function, confirm: String, kind: { default: 'primary' } })
const busy = ref(false)
async function run() {
  if (busy.value) return
  busy.value = true
  try {
    if (!p.confirm || (await ask(t(p.confirm)))) await p.action?.()
  } finally {
    busy.value = false
  }
}
</script>
<template>
  <button type="button" class="btn" :class="kind" :disabled="busy" @click="run">
    <LoaderCircle v-if="busy" class="spin" :size="16" /><slot />
  </button>
</template>
