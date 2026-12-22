import { ref, computed, watch, markRaw } from 'vue'
import { defineStore } from 'pinia'
import { openDB } from 'idb'
import { ElMessage, ElMessageBox } from 'element-plus'
import { COUNT, seed, people, matches, transition } from './data.js'
const key = 'echo-workplace-v1'
export async function resetDemo() {
  if (
    !(await ask(
      t(
        'Reset Echo? This removes your local posts, drafts, ratings, files and other changes in this demo.|重置 Echo 演示？此操作将清除本演示中你本地的提报、草稿、评价、附件及其他修改。',
      ),
    ))
  )
    return
  try {
    const files = await fileStore()
    await files.clear('files')
    localStorage.removeItem(key)
    location.replace(location.href.split('#')[0] + '#/')
    location.reload()
  } catch {
    ElMessage.error(t('Could not reset the demo.|无法重置演示数据。'))
  }
}
export const lang = ref(localStorage.getItem(key + '-lang') || 'en')
export const t = (en = '', zh) => (lang.value === 'en' ? en.split('|')[0] : (zh ?? en.split('|')[1] ?? en))
export const label = (r, k = 'title') => (r.original ? r[k] : t(r[k]))
export const who = (r) => (r.anon ? t('Anonymous|匿名员工') : people[r.person])
export const fmt = (n) => n.toLocaleString('en-US')
export const date = (n) =>
  new Date(n).toLocaleDateString(lang.value === 'en' ? 'en-GB' : 'zh-CN', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
export function ago(time) {
  const m = Math.max(0, Math.floor((Date.now() - time) / 60000))
  return m < 1
    ? t('Just now|刚刚')
    : m < 60
      ? m + t(' min ago| 分钟前')
      : m < 1440
        ? Math.floor(m / 60) + t(' hr ago| 小时前')
        : date(time)
}
export const ask = (message, { closeOnHashChange = true } = {}) =>
  ElMessageBox.confirm(message, t('Please confirm|请确认'), {
    closeOnHashChange,
    confirmButtonText: t('Confirm|确认'),
    cancelButtonText: t('Cancel|取消'),
    type: 'warning',
  }).then(
    () => true,
    () => false,
  )
export const ok = (s) => {
  ElMessage.closeAll()
  ElMessage.success({ message: t(s), duration: 1800 })
}
let db
export async function fileStore() {
  db ??= openDB('echo-files', 1, {
    upgrade(db) {
      db.createObjectStore('files')
    },
  })
  return db
}
const phrases = [
  'I have noticed this too. Thanks for bringing it up.|我也注意到了，谢谢你提出来。',
  'This would make a real difference for our team.|这个改变对我们团队很有帮助。',
  'Could we try it at the other campuses as well?|可以在其他园区也试试吗？',
  'I would be happy to help with a trial.|如果要试行，我愿意参与。',
  'Has anyone heard when this might start?|有人知道可能什么时候开始吗？',
  'This came up in our team meeting last week.|上周我们组开会也提到这个问题。',
  'The same thing happens in our building.|我们楼里也是这样。',
  'I second this suggestion.|我也赞同。',
]
export const useEcho = defineStore('echo', () => {
  const init = {
    epoch: Date.now(),
    records: {},
    seq: COUNT,
    draft: null,
    likes: [119998],
    saves: [119999],
    subs: [0, 1],
    comments: [],
    removed: [],
    seen: [],
    profile: { name: 'Maya Chen', email: 'maya@example.com' },
  }
  const s = ref(JSON.parse(localStorage.getItem(key) || 'null') || init)
  // Seed once per session. The persisted clock keeps IDs and submission dates stable on reload.
  const now = s.value.epoch
  const base = markRaw(Array.from({ length: COUNT }, (_, i) => seed(i, now)))
  // Keep the seed array shallow. Only user changes are observed and persisted.
  const rows = computed(() => {
    const edits = s.value.records
    const byId = new Map(Object.keys(edits).map((id) => [+id, edits[id]]))
    return [...byId.values()]
      .filter((r) => r && r.id > COUNT)
      .reverse()
      .concat(base.map((r) => (byId.has(r.id) ? byId.get(r.id) : r)).filter(Boolean))
  })
  const find = (id) => {
    const row = s.value.records[id]
    return row === undefined ? base[COUNT - id] : row
  }
  const name = (r) => (!r.anon && r.person === 0 ? s.value.profile.name : who(r))
  const save = () => {
    try {
      localStorage.setItem(key, JSON.stringify(s.value))
    } catch {
      ElMessage.error(t('Storage full. Changes are temporary.|存储空间不足，更改仅本次有效。'))
    }
  }
  watch(s, save, { deep: true, immediate: true, flush: 'post' })
  function toggle(field, id) {
    const a = s.value[field]
    a.includes(id) ? a.splice(a.indexOf(id), 1) : a.push(id)
  }
  const liked = (r) => s.value.likes.includes(r.id)
  const likes = (r) => r.votes + Number(liked(r))
  function thread(r) {
    const arr = Array.from({ length: r.thread }, (_, i) => ({
      key: r.id + '-' + i,
      id: r.id,
      person: 1 + ((r.id + i + 2) % 11),
      text: phrases[(i + r.id) % 8],
      time: r.time + 20000 * (i + 1),
      parent: i % 4 ? r.id + '-' + (i - (i % 4)) : null,
    }))
    if (r.id === 119994)
      arr.unshift(
        {
          key: 'mine',
          person: 0,
          text: 'Is this close to the lift?|在电梯附近吗？',
          id: r.id,
          time: r.time + 40000,
        },
        {
          key: 'reply',
          person: 2,
          text: 'Yes, just past the seating area.|对，就在休息区旁。',
          id: r.id,
          time: r.time + 80000,
          parent: 'mine',
        },
      )
    return arr
      .concat(s.value.comments.filter((c) => c.id === r.id))
      .filter(
        (c) =>
          !s.value.removed.includes(c.key) ||
          arr.some((a) => a.parent === c.key) ||
          s.value.comments.some((a) => a.parent === c.key),
      )
  }
  const notes = computed(() => [
    { key: 'reply', id: 119994, text: 'Aisha replied to your comment|Aisha 回复了你的评论', anchor: 'reply' },
    { key: 'rate', id: 119995, text: 'Your feedback is ready to rate|你的意见可以评价了', anchor: 'rating' },
    { key: 'answer', id: 119994, text: 'You received a response|你的意见收到回复', anchor: 'response' },
  ])
  const unread = computed(() => notes.value.filter((n) => !s.value.seen.includes(n.key)).length)
  function change(r, action, stars, note) {
    s.value.records[r.id] = transition(find(r.id), action, stars, note)
  }
  const personal = computed(() => rows.value.filter((r) => r.person === 0))
  async function query(q, signal) {
    await new Promise((resolve) => setTimeout(resolve, 160))
    signal?.throwIfAborted()
    // The demo filters in memory. Replace this adapter with paged HTTP calls for a shared backend.
    const all = rows.value.filter((r) => matches(r, q) && (!q.follow || s.value.subs.includes(r.cat)))
    if (q.sort === 'popular') {
      const likedIds = new Set(q.votes ?? s.value.likes)
      const score = (r) => r.votes + Number(likedIds.has(r.id))
      all.sort((a, b) => score(b) - score(a) || b.id - a.id)
    }
    if (q.sort === 'old') all.reverse()
    const start = (q.page - 1) * q.size
    return { data: all.slice(start, start + q.size).map((r) => r.id), total: all.length }
  }
  return { s, rows, personal, query, find, toggle, liked, likes, thread, notes, unread, change, name }
})
