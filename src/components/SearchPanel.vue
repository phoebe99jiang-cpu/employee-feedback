<script setup>
import { ref, reactive, computed, watch, onBeforeUnmount } from 'vue'
import { Search, RotateCcw, ChevronDown } from '@lucide/vue'
import BaseForm from './BaseForm.vue'
import { debounce, cats, parks, states } from '../data'
const p = defineProps({ query: Object, compact: Boolean })
const emit = defineEmits(['search'])
const data = reactive({ key: '', cat: '', state: '', park: '', ...p.query }),
  open = ref(!!p.query.park || !!p.query.from)
const range = ref(p.query.from ? [new Date(+p.query.from), new Date(+p.query.to - 1)] : null)
function send() {
  const [a, b] = range.value || []
  const end = b ? new Date(b) : null
  if (end) end.setDate(end.getDate() + 1)
  emit('search', {
    key: data.key,
    cat: data.cat,
    state: data.state,
    park: data.park,
    from: a?.getTime(),
    to: end?.getTime(),
  })
}
const delayed = debounce(send, 300)
watch(() => data.key, delayed)
watch(() => [data.cat, data.state, data.park, range.value], send)
onBeforeUnmount(delayed.cancel)
function reset() {
  Object.assign(data, { key: '', cat: '', state: '', park: '' })
  range.value = null
  send()
}
const fields = computed(() => [
  { key: 'key', name: 'Search|搜索', placeholder: 'Title, content or ID|标题、正文或编号', class: 'wide' },
  { key: 'cat', name: 'Category|分类', options: cats, placeholder: 'All categories|全部分类' },
  { key: 'state', name: 'Status|状态', options: states, placeholder: 'All statuses|全部状态' },
  ...(!p.compact && open.value
    ? [{ key: 'park', name: 'Campus|园区', options: parks, placeholder: 'All campuses|全部园区' }]
    : []),
])
</script>
<template>
  <div class="searchpanel">
    <BaseForm :fields="fields" :model="data" @keyup.enter="send" />
    <div class="row">
      <el-date-picker
        v-if="open && !compact"
        type="daterange"
        v-model="range"
        :start-placeholder="t('From|开始日期')"
        :end-placeholder="t('To|结束日期')"
      /><button v-if="!compact" class="link" @click="open = !open">
        {{ open ? t('Less|收起') : t('More filters|更多筛选') }} <ChevronDown :size="14" /></button
      ><button class="btn secondary right" @click="reset">
        <RotateCcw :size="15" />{{ t('Reset|重置') }}</button
      ><button class="btn primary" @click="send"><Search :size="16" />{{ t('Search|搜索') }}</button>
    </div>
  </div>
</template>
