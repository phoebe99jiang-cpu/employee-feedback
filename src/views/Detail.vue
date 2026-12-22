<script setup>
import { computed, ref, reactive, nextTick, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ArrowLeft, ChevronDown, MapPin, Check, Trash2, CornerDownRight } from '@lucide/vue'
import { useEcho, t, ok } from '../store'
import { ElMessage } from 'element-plus'
import Actions from '../components/Actions.vue'
import FileUpload from '../components/FileUpload.vue'
const route = useRoute(),
  router = useRouter(),
  e = useEcho()
const r = computed(() => e.find(+route.params.id)),
  mine = computed(() => r.value?.person === 0)
const stars = ref(0),
  note = ref(''),
  text = ref(''),
  reply = ref(null),
  input = ref(),
  expanded = reactive({})
const comments = computed(() => e.thread(r.value)),
  roots = computed(() => comments.value.filter((c) => !c.parent))
const replies = (key) => comments.value.filter((c) => c.parent === key)
const hidden = (c) => e.s.removed.includes(c.key)
const body = (c) => (hidden(c) ? t('Comment removed|评论已删除') : c.original ? c.text : t(c.text))
const author = (c) => (mine.value && r.value.anon && c.person === 0 ? t('Anonymous|匿名员工') : e.name(c))
function openReply(c) {
  reply.value = c
  input.value.focus()
  input.value.scrollIntoView({ block: 'center', behavior: 'smooth' })
}
function add() {
  if (!text.value.trim()) return
  const c = reply.value
  const entry = {
    key: crypto.randomUUID(),
    id: r.value.id,
    person: 0,
    time: Date.now(),
    original: true,
    text: text.value.trim(),
    parent: c?.parent || c?.key,
    target: c?.parent ? author(c) : null,
  }
  e.s.comments.unshift(entry)
  if (entry.parent) expanded[entry.parent] = true
  text.value = ''
  reply.value = null
  ok('Comment posted|评论已发布')
  nextTick(() =>
    document.getElementById('c-' + entry.key)?.scrollIntoView({ block: 'center', behavior: 'smooth' }),
  )
}
function remove(c) {
  if (c.person !== 0) return
  e.s.removed.push(c.key)
  if (reply.value?.key === c.key) reply.value = null
}
function withdraw() {
  if (!mine.value || r.value.state !== 0) return
  e.s.records[r.value.id] = null
  router.replace('/me')
  ok('Feedback withdrawn|意见已撤回')
}
function confirm() {
  e.change(r.value, 'confirm')
  ok('You can now rate this response|现在可以评价处理结果了')
}
function rate() {
  if (!stars.value || (stars.value < 3 && !note.value.trim())) {
    ElMessage.warning(t('Choose a rating and explain scores below 3.|请选择星级，低于三星请填写原因。'))
    return
  }
  e.change(r.value, 'rate', stars.value, note.value)
  ok('Thank you for your rating|评价已提交')
}
function back() {
  if (history.state?.back) router.back()
  else router.push('/board')
}
watch(
  () => route.hash,
  (h) => {
    if (h.startsWith('#c-') && r.value) {
      const target = comments.value.find((c) => '#c-' + c.key === h)
      if (target?.parent) expanded[target.parent] = true
    }
  },
  { immediate: true },
)
</script>
<template>
  <div class="narrow">
    <button class="link back" @click="back"><ArrowLeft :size="17" />{{ t('Back|返回') }}</button>
    <template v-if="r"
      ><article class="card panel detail">
        <div class="row">
          <Avatar :id="r.person" :anon="r.anon" />
          <div>
            <b>{{ e.name(r) }}</b
            ><small>{{ date(r.time) }} · #{{ r.id }}</small>
          </div>
          <StatusTag :state="r.state" class="right" />
        </div>
        <h1>{{ label(r) }}</h1>
        <div class="row hint">
          <span class="cat" :class="'c' + r.cat">{{ t(cats[r.cat]) }}</span
          ><MapPin :size="15" />{{ sites[Math.floor(r.park / 2)] }} · {{ t(parks[r.park]) }} ·
          {{ r.building }}
        </div>
        <p class="prose">{{ label(r, 'body') }}</p>
        <details v-if="r.files?.length" open>
          <summary>{{ t('Attachments|附件') }} ({{ r.files.length }})<ChevronDown :size="18" /></summary>
          <FileUpload :files="r.files" readonly />
        </details>
        <div class="row"><Actions :r="r" /></div>
        <div class="row foot" v-if="mine && r.state === 0">
          <BaseButton
            kind="danger"
            confirm="Withdraw this feedback? This cannot be undone.|确定撤回这条意见吗？撤回后无法恢复。"
            :action="withdraw"
            >{{ t('Withdraw|撤回') }}</BaseButton
          ><router-link class="btn secondary right" :to="'/submit/' + r.id">{{
            t('Edit feedback|编辑意见')
          }}</router-link>
        </div>
      </article>
      <details class="card panel gap" open>
        <summary>{{ t('Progress|处理进度') }}<ChevronDown :size="18" /></summary>
        <div class="steps">
          <div v-for="(s, i) in states" :key="s" :class="{ done: i <= r.state }">
            <span
              ><Check v-if="i < r.state" :size="15" /><template v-else>{{ i + 1 }}</template></span
            >{{ t(s) }}
          </div>
        </div>
        <div v-if="r.state >= 2" id="response" class="response">
          <b>{{ t('Response|处理回复') }}</b>
          <p>{{ t(r.response) }}</p>
          <BaseButton v-if="mine && r.state === 2" :action="confirm">{{
            t('Confirm receipt|确认收到')
          }}</BaseButton>
        </div>
        <div v-if="mine && r.state === 3" id="rating" class="gap">
          <h3>{{ t('How satisfied are you with this response?|你对这次处理结果满意吗？') }}</h3>
          <el-rate v-model="stars" size="large" /><textarea
            rows="3"
            v-model="note"
            maxlength="500"
            :placeholder="t('Add a note (required for 1 or 2 stars)|评价内容（低于三星必填）')"
          /><BaseButton :action="rate">{{ t('Submit rating|提交评价') }}</BaseButton>
        </div>
        <div v-if="r.state === 4" id="rating" class="gap">
          <b>{{ t('Satisfaction rating|满意度评价') }}</b>
          <div><el-rate disabled :model-value="r.stars" /></div>
          <div class="prose">{{ r.note }}</div>
        </div>
      </details>
      <details class="card panel gap" id="comments" open>
        <summary>{{ t('Comments|评论') }} ({{ comments.length }})<ChevronDown :size="18" /></summary>
        <div v-if="reply" class="row gap">
          <CornerDownRight :size="16" />{{ t('Replying to |回复 ') + author(reply)
          }}<button class="link right" @click="reply = null">{{ t('Cancel|取消') }}</button>
        </div>
        <textarea
          ref="input"
          v-model="text"
          :placeholder="t('Add a comment…|写下你的评论…')"
          rows="3"
          maxlength="600"
        />
        <div class="row">
          <small>{{ text.length }} / 600</small
          ><BaseButton class="right" :disabled="!text.trim()" :action="add">{{
            reply ? t('Reply|回复') : t('Post comment|发布评论')
          }}</BaseButton>
        </div>
        <div v-for="c in roots" :key="c.key" class="thread">
          <div
            v-for="m of [c, ...replies(c.key).slice(0, expanded[c.key] ? undefined : 1)]"
            :key="m.key"
            :id="'c-' + m.key"
            class="comment"
            :class="{ nested: m.parent }"
          >
            <Avatar :id="m.person" :anon="mine && r.anon && m.person === 0" :size="32" />
            <div>
              <div class="row">
                <b>{{ author(m) }}</b
                ><small>{{ ago(m.time) }}</small>
              </div>
              <p class="prose">
                <b v-if="m.target && !hidden(m)">@{{ m.target }} </b>{{ body(m) }}
              </p>
              <div class="row" v-if="!hidden(m)">
                <button class="link" @click="openReply(m)">{{ t('Reply|回复') }}</button
                ><BaseButton
                  v-if="m.person === 0"
                  kind="plain"
                  confirm="Delete this comment?|确定删除这条评论吗？"
                  :action="() => remove(m)"
                  ><Trash2 :size="14" />{{ t('Delete|删除') }}</BaseButton
                >
              </div>
            </div>
          </div>
          <button
            class="link nested"
            v-if="replies(c.key).length > 1"
            @click="expanded[c.key] = !expanded[c.key]"
          >
            {{
              expanded[c.key]
                ? t('Hide replies|收起回复')
                : t('Show more replies|展开更多回复') + ' (' + (replies(c.key).length - 1) + ')'
            }}
          </button>
        </div>
      </details></template
    >
    <div v-else class="card empty">
      {{ t('This feedback is no longer available.|此意见已撤回或不存在。') }}
    </div>
  </div>
</template>
