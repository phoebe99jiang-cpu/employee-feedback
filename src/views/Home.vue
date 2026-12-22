<script setup>
import { computed, ref, nextTick, onActivated, onDeactivated, watch } from 'vue'
import {
  ArrowUpRight,
  Plus,
  FileText,
  ChevronRight,
  Paperclip,
  SlidersHorizontal,
  ChevronDown,
  ArrowUp,
} from '@lucide/vue'
import { useEcho, t } from '../store'
import { throttle } from '../data'
import Campus from '../components/Campus.vue'
import RatingChart from '../components/RatingChart.vue'
import Actions from '../components/Actions.vue'
import guide0 from '../assets/guide0.pdf?inline'
import guide1 from '../assets/guide1.pdf?inline'
import guide2 from '../assets/guide2.pdf?inline'
const docs = [
  ['Campus shuttle guide|园区班车指南', guide0],
  ['Employee benefits handbook|员工福利手册', guide1],
  ['Dining hours & meal plans|餐厅营业时间与菜单', guide2],
]
function pdf(data) {
  const url = URL.createObjectURL(
    new Blob([Uint8Array.from(atob(data.split(',')[1]), (c) => c.charCodeAt(0))], {
      type: 'application/pdf',
    }),
  )
  window.open(url, '_blank', 'noopener')
  setTimeout(() => URL.revokeObjectURL(url), 120000)
}
const e = useEcho(),
  tab = ref(0),
  cat = ref(''),
  page = ref(1),
  ids = ref([]),
  busy = ref(false),
  error = ref(false),
  total = ref(0)
const tabs = ['Latest|最新', 'Popular|热门', 'Following|已订阅']
const start = ref(0),
  list = ref(),
  end = ref(),
  up = ref(false)
const shown = computed(() =>
  ids.value
    .slice(start.value, start.value + 24)
    .map((id) => e.find(id))
    .filter(Boolean),
)
// Freeze the popular sort for one scroll session so new likes cannot shift page boundaries.
let controller,
  active = false,
  stale = true,
  votes = []
async function load(reset = false) {
  if (reset) {
    controller?.abort()
    page.value = 1
    ids.value = []
    start.value = 0
    stale = false
    votes = e.s.likes.slice()
  } else if (busy.value || ids.value.length >= total.value) return
  controller = new AbortController()
  const signal = controller.signal
  error.value = false
  busy.value = true
  try {
    const res = await e.query(
      {
        size: 12,
        votes,
        page: page.value,
        follow: tab.value === 2,
        sort: tab.value === 1 ? 'popular' : '',
        cat: cat.value,
      },
      signal,
    )
    if (signal.aborted) return
    ids.value.push(...res.data)
    page.value++
    total.value = res.total
  } catch {
    if (!signal.aborted) error.value = true
  } finally {
    if (!signal.aborted) {
      busy.value = false
      nextTick(scan)
    }
  }
}
const scan = throttle(() => {
  if (!active || !list.value) return
  up.value = window.scrollY > 800
  // Reserve the off-screen rows with padding and keep five above the viewport.
  const offset = -list.value.getBoundingClientRect().top
  start.value = Math.max(0, Math.min(ids.value.length - 24, Math.floor(offset / 219) - 5))
  if (!error.value && end.value?.getBoundingClientRect().top < innerHeight + 320) load()
}, 80)
watch([tab, cat, () => e.rows, () => e.s.subs.join(',')], () => {
  if (active) load(true)
  else stale = true
})
onActivated(() => {
  active = true
  if (stale) load(true)
  window.addEventListener('scroll', scan)
  scan()
})
onDeactivated(() => {
  active = false
  window.removeEventListener('scroll', scan)
  scan.cancel()
})
function top() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>
<template>
  <div>
    <section class="hero">
      <Campus />
      <div>
        <h1>{{ t('Welcome back, |欢迎回来，') }}{{ e.s.profile.name.split(' ')[0] }}!</h1>
        <p>
          {{
            t('Share your ideas and help shape a better workplace.|分享你的想法，让我们的工作环境更美好。')
          }}
        </p>
        <router-link to="/submit" class="btn primary"
          ><Plus :size="19" />{{ t('Submit feedback|提报意见') }}</router-link
        >
      </div>
    </section>
    <div class="columns">
      <section>
        <div class="feedbar">
          <h2>{{ t('Community feed|意见动态') }}</h2>
          <div class="tabs">
            <button v-for="(a, i) in tabs" :key="a" :class="{ active: tab === i }" @click="tab = i">
              {{ t(a) }}
            </button>
          </div>
          <div class="filter">
            <SlidersHorizontal :size="15" /><select v-model="cat" :aria-label="t('Category|分类')">
              <option value="">{{ t('All categories|全部分类') }}</option>
              <option v-for="(c, i) of cats" :value="i" :key="c">{{ t(c) }}</option></select
            ><ChevronDown :size="14" />
          </div>
        </div>
        <div
          ref="list"
          :style="{
            paddingTop: start * 219 + 'px',
            paddingBottom: Math.max(0, ids.length - start - 24) * 219 + 'px',
          }"
        >
          <div v-for="r of shown" :key="r.id" class="feedslot">
            <article class="card post" @click="$router.push('/item/' + r.id)">
              <div class="row">
                <Avatar :id="r.person" :anon="r.anon" />
                <div>
                  <b>{{ e.name(r) }}</b>
                  <div class="meta">{{ ago(r.time) }} <span>·</span> {{ t(parks[r.park]) }}</div>
                </div>
                <StatusTag class="right" :state="r.state" />
              </div>
              <h3>
                <router-link :to="'/item/' + r.id" @click.stop>{{ label(r) }}</router-link
                ><Paperclip v-if="r.files?.length" :size="15" />
              </h3>
              <p>{{ label(r, 'body') }}</p>
              <div class="postbase">
                <span class="cat" :class="'c' + r.cat">{{ t(cats[r.cat]) }}</span
                ><Actions :r="r" />
              </div>
            </article>
          </div>
        </div>
        <div ref="end">
          <el-skeleton v-if="busy" class="card panel" :rows="3" animated />
          <div v-else-if="error" class="empty">
            <button class="link" @click="load(!ids.length)">{{ t('Retry loading|重新加载') }}</button>
          </div>
          <div v-else-if="!ids.length" class="card empty">
            {{ t('No feedback here yet.|暂无相关意见') }}
            <router-link v-if="tab === 2" class="link" to="/me/subscriptions">{{
              t('Manage subscriptions|管理订阅')
            }}</router-link>
          </div>
          <p v-else-if="ids.length >= total" class="empty">{{ t('You’re all caught up.|已加载全部意见') }}</p>
        </div>
      </section>
      <aside>
        <div class="card side">
          <div class="row">
            <h2>{{ t('Employee satisfaction|员工满意度') }}</h2>
            <router-link class="icon right" :title="t('View analytics|查看统计')" to="/analytics"
              ><ArrowUpRight :size="19"
            /></router-link>
          </div>
          <RatingChart :rows="e.rows" />
        </div>
        <div class="card side docs">
          <h2>{{ t('Employee resources|员工资料') }}</h2>
          <button v-for="([title, data], i) in docs" :key="title" @click="pdf(data)">
            <span class="pdf"><FileText :size="20" /></span>
            <div>
              {{ t(title) }}<small>PDF &nbsp;·&nbsp; {{ date(e.s.epoch - (i * 7 + 2) * 86400000) }}</small>
            </div>
            <ChevronRight class="right" :size="17" />
          </button>
        </div>
      </aside>
    </div>
    <button v-if="up" class="btn primary float" @click="top" :title="t('Back to top|回到顶部')">
      <ArrowUp :size="20" />
    </button>
  </div>
</template>
