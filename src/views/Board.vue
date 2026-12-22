<script setup>
import { ref, computed, watch, onActivated, onDeactivated } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Plus } from '@lucide/vue'
import { useEcho } from '../store'
import DataTable from '../components/DataTable.vue'
import SearchPanel from '../components/SearchPanel.vue'
const route = useRoute(),
  router = useRouter(),
  e = useEcho()
const page = computed(() => Math.max(1, parseInt(route.query.page) || 1)),
  size = computed(() => ([10, 20, 50].includes(+route.query.size) ? +route.query.size : 10))
const ids = ref([]),
  total = ref(0),
  busy = ref(true),
  error = ref(false),
  active = ref(false)
let ctrl
const cols = [
  { key: 'id', name: 'ID|编号', width: 90 },
  { key: 'title', name: 'Feedback|意见标题', min: 240 },
  { key: 'cat', name: 'Category|分类', width: 132 },
  { key: 'park', name: 'Campus|园区', width: 170 },
  { key: 'state', name: 'Status|状态', width: 166 },
  { key: 'time', name: 'Submitted|提报日期', width: 135 },
]
function update(values) {
  const query = { ...route.query, page: 1, ...values }
  for (const k in query) if (query[k] == null || query[k] === '') delete query[k]
  router.replace({ path: '/board', query })
  window.scrollTo(0, 0)
}
async function load() {
  if (!active.value || route.path != '/board') return
  ctrl?.abort()
  ctrl = new AbortController()
  const signal = ctrl.signal
  busy.value = true
  error.value = false
  try {
    const res = await e.query({ ...route.query, page: page.value, size: size.value }, signal)
    if (signal.aborted) return
    total.value = res.total
    ids.value = res.data
    if (page.value > Math.max(1, Math.ceil(res.total / size.value))) update({ page: 1 })
  } catch {
    if (!signal.aborted) error.value = true
  } finally {
    if (!signal.aborted) busy.value = false
  }
}
watch(() => route.fullPath, load)
onActivated(() => {
  active.value = true
  load()
})
onDeactivated(() => {
  active.value = false
  ctrl?.abort()
})
</script>
<template>
  <div>
    <div class="pagetitle">
      <h1>{{ t('Feedback board|意见大厅') }}</h1>
      <router-link to="/submit" class="btn primary"
        ><Plus :size="18" />{{ t('Submit feedback|提报意见') }}</router-link
      >
    </div>
    <SearchPanel class="card panel" :query="route.query" @search="update" />
    <div class="card panel gap">
      <div class="row sectiontitle">
        <h2>
          {{ t('All feedback|全部意见') }} <small>{{ fmt(total) }}</small>
        </h2>
        <select
          class="input right"
          :value="route.query.sort || ''"
          @change="update({ sort: $event.target.value })"
        >
          <option value="">{{ t('Newest first|最新优先') }}</option>
          <option value="old">{{ t('Oldest first|最早优先') }}</option>
          <option value="popular">{{ t('Most liked|点赞最多') }}</option>
        </select>
      </div>
      <el-skeleton v-if="busy && !ids.length" :rows="10" animated />
      <div v-else-if="error" class="empty">
        <button class="link" @click="load">{{ t('Try again|重试') }}</button>
      </div>
      <DataTable
        v-else
        :class="{ loading: busy }"
        :columns="cols"
        :rows="ids.map(e.find).filter(Boolean)"
        :total="total"
        :page="page"
        :size="size"
        @page="update({ page: $event })"
        @size="update({ size: $event })"
      >
        <template #title="{ row }"
          ><router-link class="subject" :to="'/item/' + row.id">{{ label(row) }}</router-link></template
        >
        <template #cat="{ row }"
          ><span class="cat" :class="'c' + row.cat">{{ t(cats[row.cat]) }}</span></template
        >
        <template #park="{ row }">{{ t(parks[row.park]) }}</template><template #state="{ row }"
          ><StatusTag :state="row.state" /></template
        ><template #time="{ row }">{{ date(row.time) }}</template></DataTable
      >
    </div>
  </div>
</template>
