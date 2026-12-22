<script setup>
import { ref, watch, onMounted, onBeforeUnmount, onActivated } from 'vue'
import * as ec from 'echarts/core'
import { PieChart, LineChart, BarChart } from 'echarts/charts'
import { GridComponent, TooltipComponent, LegendComponent, VisualMapComponent } from 'echarts/components'
import { SVGRenderer } from 'echarts/renderers'
ec.use([
  PieChart,
  LineChart,
  BarChart,
  GridComponent,
  TooltipComponent,
  LegendComponent,
  VisualMapComponent,
  SVGRenderer,
])
const p = defineProps({ options: Object })
const box = ref()
let chart, obs
function paint() {
  chart?.setOption({ animationDuration: 420, textStyle: { fontFamily: 'inherit' }, ...p.options }, true)
}
onMounted(() => {
  chart = ec.init(box.value, null, { renderer: 'svg' })
  paint()
  obs = new ResizeObserver(() => {
    if (box.value?.clientWidth) chart.resize()
  })
  obs.observe(box.value)
})
watch(() => p.options, paint)
onActivated(() => chart?.resize())
onBeforeUnmount(() => {
  obs?.disconnect()
  chart?.dispose()
})
</script>
<template><div class="chart" ref="box"></div></template>
