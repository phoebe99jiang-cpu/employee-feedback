<script setup>
import { computed, ref } from 'vue'
import { graphic } from 'echarts/core'
import { Trophy } from '@lucide/vue'
import { useEcho, t, fmt, lang } from '../store'
import { cats, parks, sites, day, distribution } from '../data'
import DataTable from '../components/DataTable.vue'
import RatingChart from '../components/RatingChart.vue'
import ChartContainer from '../components/ChartContainer.vue'
const e = useEcho()
const range = ref(null),
  regions = ref([]),
  sort = ref({})
const rows = computed(() => {
  if (!range.value) return e.rows
  const [a, b] = range.value
  return e.rows.filter((r) => r.time >= +a && r.time < +b + day)
})
const stats = computed(() => {
  const byMonth = new Map(),
    totals = cats.map(() => 0)
  const campus = parks.map((p, i) => ({
    id: i,
    site: sites[Math.floor(i / 2)],
    park: t(p),
    ...Object.fromEntries(cats.map((_, j) => ['cat' + j, 0])),
    sum: 0,
    n: 0,
    total: 0,
  }))
  for (const r of rows.value) {
    const d = new Date(r.time),
      key = d.getFullYear() * 12 + d.getMonth()
    if (!byMonth.has(key)) byMonth.set(key, { key, time: r.time, rows: [], complete: 0 })
    const m = byMonth.get(key)
    m.rows.push(r)
    if (r.state >= 2) m.complete++
    totals[r.cat]++
    const a = campus[r.park]
    a.total++
    a['cat' + r.cat]++
    if (r.stars) {
      a.sum += r.stars
      a.n++
    }
  }
  const months = [...byMonth.values()]
    .sort((a, b) => a.key - b.key)
    .map((m) => ({
      month: new Date(m.time).toLocaleDateString(lang.value === 'en' ? 'en-GB' : 'zh-CN', {
        month: 'short',
        year: '2-digit',
      }),
      count: m.rows.length,
      rate: +((100 * m.complete) / m.rows.length).toFixed(1),
      avg: +distribution(m.rows).avg || null,
    }))
  for (const c of campus) c.avg = c.n ? +(c.sum / c.n).toFixed(3) : null
  campus
    .filter((a) => a.n)
    .sort((a, b) => b.avg - a.avg)
    .forEach((a, i) => (a.rank = i + 1))
  return { months, totals, campus: campus.filter((a) => a.total) }
})
const base = {
  grid: { top: 48, bottom: 46, left: 60, right: 50 },
  tooltip: { trigger: 'axis', confine: true },
  legend: { top: 0, itemGap: 28, itemHeight: 9, itemWidth: 14, textStyle: { color: '#546477' } },
  yAxis: { type: 'value', splitLine: { lineStyle: { color: '#edf0f5' } }, axisLabel: { color: '#637381' } },
}
const gradient = new graphic.LinearGradient(0, 0, 0, 1, [
  { offset: 0, color: '#10b9a1' },
  { offset: 1, color: '#a6ebdc' },
])
const bars = {
  type: 'bar',
  barMaxWidth: 34,
  color: '#0dac97',
  itemStyle: { color: gradient, borderRadius: [5, 5, 0, 0] },
}
const plots = computed(() => {
  const { months: m, totals } = stats.value
  const xAxis = {
    type: 'category',
    data: m.map((x) => x.month),
    axisTick: { show: false },
    axisLine: { lineStyle: { color: '#dae2e7' } },
    axisLabel: { color: '#627284', rotate: m.length > 6 ? 25 : 0 },
  }
  const line = { type: 'line', symbolSize: 7, lineStyle: { width: 3 }, connectNulls: false }
  return [
    {
      ...base,
      xAxis,
      yAxis: [
        base.yAxis,
        { type: 'value', max: 100, min: 0, axisLabel: { formatter: '{value}%' }, splitLine: { show: false } },
      ],
      tooltip: {
        ...base.tooltip,
        formatter: (a) =>
          a[0].axisValue +
          '<br>' +
          a
            .map((x) => x.marker + ' ' + x.seriesName + ' ' + fmt(x.value) + (x.seriesIndex ? '%' : ''))
            .join('<br>'),
      },
      series: [
        { ...bars, name: t('Submissions|提报数'), data: m.map((x) => x.count) },
        {
          ...line,
          name: t('Response rate|处理完成率'),
          color: '#536be0',
          yAxisIndex: 1,
          data: m.map((x) => x.rate),
        },
      ],
    },
    {
      ...base,
      xAxis,
      yAxis: { ...base.yAxis, min: 1, max: 5, interval: 1 },
      visualMap: {
        show: false,
        type: 'piecewise',
        dimension: 1,
        pieces: [
          { lt: 3, color: '#de6262' },
          { gte: 3, lt: 4, color: '#f4a239' },
          { gte: 4, color: '#079c89' },
        ],
      },
      series: [{ ...line, name: t('Average rating|平均评分'), color: '#079c89', data: m.map((x) => x.avg) }],
    },
    {
      ...base,
      xAxis: {
        ...xAxis,
        data: cats.map((c) => t(c)),
        axisLabel: { ...xAxis.axisLabel, rotate: 18, interval: 0 },
      },
      series: [{ ...bars, name: t('Submissions|提报量'), data: totals }],
    },
  ]
})
const cols = computed(() => [
  { key: 'site', name: 'Region|地区', width: 145, filters: sites.map((v) => ({ text: v, value: v })) },
  { key: 'park', name: 'Campus|厂区', width: 166 },
  {
    key: 'cats',
    name: 'Submissions by category|各分类提报量',
    align: 'center',
    children: cats.map((c, i) => ({ key: 'cat' + i, name: c })),
  },
  { key: 'avg', name: 'Rating|平均分', sort: 'custom', width: 100 },
  { key: 'rank', name: 'Rank|排名', width: 87, sort: 'custom' },
])
const ordered = computed(() => {
  const { prop, order } = sort.value
  const out = stats.value.campus.filter((a) => !regions.value.length || regions.value.includes(a.site))
  if (order)
    out.sort((a, b) => ((a[prop] ?? Infinity) - (b[prop] ?? Infinity)) * (order === 'ascending' ? 1 : -1))
  return out
})
function span({ row, columnIndex, rowIndex: i }) {
  if (columnIndex !== 0) return
  const list = ordered.value
  if (i && list[i - 1].site === row.site) return [0, 0]
  let n = 1
  while (list[i + n]?.site === row.site) n++
  return [n, 1]
}
</script>
<template>
  <div>
    <div class="pagetitle">
      <h1>{{ t('Analytics|数据统计') }}</h1>
      <div class="row">
        <el-date-picker
          v-model="range"
          type="daterange"
          :start-placeholder="t('Start date|起始日期')"
          :end-placeholder="t('End date|结束日期')"
        />
      </div>
    </div>
    <div v-if="!rows.length" class="card empty">
      {{ t('No feedback during this period.|此期间暂无意见。') }}
      <button class="link" @click="range = null">{{ t('Clear filter|清空筛选') }}</button>
    </div>
    <template v-else
      ><div class="graphs">
        <section class="card panel">
          <h2>{{ t('Employee satisfaction|员工满意度') }}</h2>
          <RatingChart :rows="rows" />
        </section>
        <section class="card panel" v-for="(plot, i) in plots" :key="i">
          <h2>
            {{
              t(
                [
                  'Monthly activity|每月提报与处理情况',
                  'Satisfaction trend|满意度趋势',
                  'Feedback by category|意见分类统计',
                ][i],
              )
            }}
          </h2>
          <ChartContainer :options="plot" />
        </section>
      </div>
      <div class="card panel gap">
        <h2>{{ t('Campus comparison|园区统计排名') }}</h2>
        <p class="hint">
          {{
            t(
              'Ranked by average rating. Response rate includes all feedback with a response.|按平均评分排名。处理完成率包括已回复、待评价和已评价的意见。',
            )
          }}
        </p>
        <DataTable
          :rows="ordered"
          :columns="cols"
          :span="span"
          @filter="regions = $event.site || []"
          @sort="sort = $event"
          ><template #avg="{ row }">{{ row.avg?.toFixed(2) ?? '—' }}</template
          ><template #rank="{ row }"
            ><div class="row">
              <Trophy
                v-if="row.rank <= 3"
                :size="17"
                :color="['#d39b14', '#8596aa', '#b56b37'][row.rank - 1]"
              />{{ row.rank || '—' }}
            </div></template
          ></DataTable
        >
      </div></template
    >
  </div>
</template>
