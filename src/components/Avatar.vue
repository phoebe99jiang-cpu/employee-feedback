<script setup>
import { UserRound } from '@lucide/vue'
import { computed } from 'vue'
const p = defineProps({ id: Number, anon: Boolean, size: { default: 38 } })
const woman = computed(() => [0, 2, 4, 6, 8, 11].includes(p.id))
const skin = computed(() => ['#ffcea6', '#edb385', '#d99a6b', '#fad2a6'][p.id % 4])
</script>
<template>
  <span
    class="avatar"
    :style="{
      width: size + 'px',
      height: size + 'px',
      background: anon
        ? '#e8edf3'
        : ['#ffdbaa', '#b9e5f7', '#f9d6cc', '#e2dcfb', '#fde9a9', '#c7efe8'][id % 6],
    }"
  >
    <UserRound v-if="anon" :size="size * 0.58" color="#62748a" />
    <svg v-else viewBox="0 0 48 48">
      <g fill="#292937">
        <path v-if="woman" d="M9 37Q6 26 11 14C14 1 32 1 37 13Q43 28 40 37Z" />
        <circle v-if="id === 0 || id === 4" cx="29" cy="8" r="7" />
        <path v-if="!woman" d="M12 23Q10 16 11 10L17 11Q23 3 35 7L34 11Q41 12 35 24Z" />
      </g>
      <path
        :fill="['#13605b', '#304268', '#b45639', '#5555ad', '#247d80'][id % 5]"
        d="M5 49Q9 34 23 34Q40 34 43 49Z"
      />
      <g :fill="skin">
        <path d="M20 29V36Q24 43 28 36V29" />
        <ellipse cx="24" cy="22" rx="11" ry="12.5" />
        <circle cx="13" cy="23" r="2.5" />
        <circle cx="35" cy="23" r="2.5" />
      </g>
      <path
        fill="#292937"
        :d="
          woman
            ? 'M12 23Q10 6 24 6Q38 6 36 23Q30 18 25 13Q20 19 12 20'
            : 'M12 22L12 13L25 8L35 12L36 22L31 14Q23 18 16 16Z'
        "
      />
      <path stroke="#302730" stroke-width="1.7" stroke-linecap="round" d="M19 22v1m10-1v1" />
      <path d="M21 28q3 3 6 0" fill="none" stroke="#983f38" stroke-linecap="round" stroke-width="1.3" />
      <g v-if="id % 3 === 1" stroke="#2d3342" stroke-width="1.3" fill="none">
        <circle cx="18.5" cy="22.5" r="4.2" />
        <circle cx="29.5" cy="22.5" r="4.2" />
        <path d="M23 22h2" />
      </g></svg
  ></span>
</template>
