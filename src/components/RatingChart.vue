<script setup>
import { computed } from 'vue'
import { Star } from '@lucide/vue'
import ChartContainer from './ChartContainer.vue'
import { distribution } from '../data'
import { t, fmt } from '../store'
const p = defineProps({ rows: Array })
const stats = computed(() => distribution(p.rows))
const colors = ['#099d8a', '#67cfc0', '#f5c563', '#f59a60', '#e96868']
const options = computed(() => ({
  color: colors,
  tooltip: { confine: true, trigger: 'item', formatter: (x) => x.name + ' · ' + fmt(x.value) },
  series: [
    {
      type: 'pie',
      radius: ['74%', '97%'],
      label: { show: false },
      emphasis: { scaleSize: 2 },
      itemStyle: { borderWidth: 2, borderColor: '#fff', borderRadius: 3 },
      data: stats.value.counts.map((v, i) => ({ name: 5 - i + t(' stars| 星'), value: v })),
    },
  ],
}))
</script>
<template>
  <div class="ratingbox">
    <div class="ring">
      <ChartContainer :options="options" />
      <div>
        <strong>{{ stats.avg }}</strong
        ><span><Star :size="14" color="#f7b640" fill="#f7b640" /> {{ t('out of 5|满分 5 星') }}</span>
      </div>
    </div>
    <div class="legend">
      <div v-for="(pc, i) of stats.pct" :key="i">
        <i :style="{ background: colors[i] }" />{{ 5 - i }} {{ i === 4 ? t('star|星') : t('stars|星')
        }}<b>{{ pc }}%</b>
      </div>
    </div>
  </div>
  <p class="caption">{{ t('Based on |共 ') + fmt(stats.n) + t(' ratings| 次评价') }}</p>
</template>
