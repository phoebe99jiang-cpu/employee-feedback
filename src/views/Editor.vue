<script setup>
import { computed, ref, watch, reactive } from 'vue'
import { useRoute, useRouter, onBeforeRouteLeave } from 'vue-router'
import { ShieldCheck, ArrowLeft, Send } from '@lucide/vue'
import { ElMessage } from 'element-plus'
import { useEcho, t, ok, ask } from '../store'
import { sites, parks, buildings, cats } from '../data'
import BaseForm from '../components/BaseForm.vue'
import FileUpload from '../components/FileUpload.vue'
const e = useEcho(),
  route = useRoute(),
  router = useRouter()
const edit = route.params.id,
  old = edit ? e.find(+edit) : null
const allowed = !edit || (old?.person === 0 && old.state === 0)
const src = old || e.s.draft
const model = reactive(
  src
    ? {
        ...src,
        title: src.original ? src.title : t(src.title),
        body: src.original ? src.body : t(src.body),
        files: [...(src.files || [])],
        site: Math.floor(src.park / 2),
        contact: src.anon ? '' : src.contact || e.s.profile.email,
      }
    : { title: '', body: '', anon: false, contact: e.s.profile.email, files: [] },
)
if (src && !Number.isInteger(src.park)) model.site = src.site
const fields = computed(() => [
  {
    key: 'title',
    name: 'Title|意见标题',
    required: true,
    max: 120,
    placeholder: 'Summarise your suggestion|简要概括你的建议',
    class: 'full',
  },
  { key: 'cat', name: 'Category|意见分类', options: cats, required: true, class: 'full' },
  {
    key: 'site',
    name: 'Region|地区',
    options: sites,
    required: true,
    change() {
      model.park = model.building = undefined
    },
  },
  {
    key: 'park',
    name: 'Campus|厂区',
    options: parks.slice(model.site * 2, model.site * 2 + 2),
    values: [model.site * 2, model.site * 2 + 1],
    disabled: model.site == null,
    required: true,
    change() {
      model.building = undefined
    },
  },
  {
    key: 'building',
    name: 'Building|办公楼',
    options: buildings(model.park || 0),
    values: buildings(model.park || 0),
    disabled: model.park == null,
    required: true,
  },
  {
    key: 'body',
    name: 'Description|意见内容',
    required: true,
    lines: 5,
    max: 2000,
    class: 'full',
    placeholder:
      'What would you like to change? Include any details that might help.|你想改善什么？请描述具体情况和建议。',
  },
])
const contact = [
  {
    key: 'contact',
    name: 'Email or phone|邮箱或电话',
    required: true,
    class: 'full',
    rule: (v) =>
      !/^([^@\s]+@[^@\s]+\.[^@\s]+|\+?[\d ()-]{7,20})$/.test(v) ||
      (!v.includes('@') && v.replace(/\D/g, '').length < 7)
        ? 'Enter a valid email or phone|请输入有效的邮箱或电话'
        : '',
  },
]
const form = ref(),
  info = ref(),
  upload = ref()
const defaultContact = e.s.profile.email
const baseline = ref(JSON.stringify(model))
const saved = ref(Boolean(src))
const dirty = computed(() => {
  if (JSON.stringify(model) === baseline.value) return false
  // In a fresh, empty form the anonymous switch alone creates no content to lose.
  if (saved.value) return true
  return Boolean(
    model.title.trim() ||
    model.body.trim() ||
    model.files.length ||
    [model.cat, model.site, model.park, model.building].some((v) => v != null && v !== '') ||
    (model.contact.trim() && model.contact !== defaultContact),
  )
})
watch(
  () => model.anon,
  (anon) => {
    if (anon) model.contact = ''
  },
)
let leavePrompt
function canLeave() {
  if (!dirty.value && !upload.value?.pending()) return true
  // A browser Back fires hashchange while the router is waiting for this decision.
  leavePrompt ??= ask(t('Leave without saving your latest changes?|放弃未保存的修改并离开？'), {
    closeOnHashChange: false,
  }).finally(() => {
    leavePrompt = undefined
  })
  return leavePrompt
}
let backApproved = false
onBeforeRouteLeave(() => {
  if (!backApproved) return canLeave()
  backApproved = false
  return true
})
async function back() {
  if (backApproved || !(await canLeave()) || backApproved) return
  backApproved = true
  if (router.options.history.state.back) router.back()
  else router.push('/')
}
function markSaved() {
  baseline.value = JSON.stringify(model)
  saved.value = true
}
function ready() {
  if (upload.value.pending()) {
    ElMessage.warning(t('Finish or remove pending uploads first.|请先完成上传或移除失败的文件。'))
    return false
  }
  return true
}
function clone() {
  return JSON.parse(JSON.stringify({ ...model, original: true, contact: model.anon ? '' : model.contact }))
}
function draft() {
  if (!ready()) return
  e.s.draft = clone()
  markSaved()
  ok('Draft saved on this device|草稿已保存到本机')
}
async function submit() {
  const valid = form.value.validate(),
    contactOK = info.value?.validate() ?? true
  if (!valid || !contactOK) {
    ElMessage.warning(t('Check the highlighted fields.|请检查标记的字段。'))
    return
  }
  if (!ready() || !allowed) return
  const id = old?.id || ++e.s.seq
  e.s.records[id] = { votes: 0, thread: 0, stars: 0, time: Date.now(), ...clone(), id, person: 0, state: 0 }
  if (!edit) e.s.draft = null
  markSaved()
  ok(edit ? 'Changes saved|修改已保存' : 'Feedback submitted|提报成功')
  await router.replace('/item/' + id)
}
</script>
<template>
  <div class="narrow">
    <button class="link back" @click="back"><ArrowLeft :size="17" />{{ t('Back|返回') }}</button>
    <div v-if="allowed" class="card panel editor">
      <h1>{{ edit ? t('Edit feedback|编辑意见') : t('Submit feedback|提报意见') }}</h1>
      <p class="hint">
        {{
          t(
            'Demo only. Use sample contact details and files. Everything stays in this browser.|本地演示，请使用虚构的联系方式和示例附件。数据仅保存在当前浏览器。',
          )
        }}
      </p>
      <BaseForm :model="model" :fields="fields" ref="form" />
      <h4>{{ t('Attachments|附件') }}</h4>
      <FileUpload :files="model.files" ref="upload" />
      <div class="row privacy">
        <ShieldCheck :size="22" />
        <div>
          <b>{{ t('Post anonymously|匿名提报') }}</b><small>{{
            t(
              'Hide your name and clear contact details. You can still track this in My space.|隐藏姓名并清空联系方式，仍可在个人中心查看。',
            )
          }}</small>
        </div>
        <el-switch class="right" v-model="model.anon" :aria-label="t('Anonymous|匿名')" />
      </div>
      <BaseForm v-if="!model.anon" ref="info" :model="model" :fields="contact" />
      <div class="row foot">
        <BaseButton v-if="!edit" kind="secondary" :action="draft">{{
          t('Save draft|保存草稿')
        }}</BaseButton><BaseButton class="right" :action="submit"
          ><Send :size="16" />{{
            edit ? t('Save changes|保存修改') : t('Submit feedback|提交意见')
          }}</BaseButton
        >
      </div>
    </div>
    <div v-else class="empty">{{ t('This feedback cannot be edited.|此意见无法编辑。') }}</div>
  </div>
</template>
