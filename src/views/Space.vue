<script setup>
import { computed, ref, reactive } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import {
  FileText,
  Bookmark,
  ThumbsUp,
  MessageCircle,
  MessagesSquare,
  Bell,
  Rss,
  ChevronRight,
  Check,
  Plus,
  Pencil,
} from '@lucide/vue'
import { matches } from '../data'
import { useEcho, t, ok, label } from '../store'
import SearchPanel from '../components/SearchPanel.vue'
import BaseForm from '../components/BaseForm.vue'
const e = useEcho(),
  route = useRoute(),
  router = useRouter()
const tabs = [
  ['mine', 'My feedback|我的提报', FileText],
  ['saves', 'Saved|我的收藏', Bookmark],
  ['likes', 'Likes|我的点赞', ThumbsUp],
  ['comments', 'Comments|我的评论', MessageCircle],
  ['replies', 'Replies|收到的回复', MessagesSquare],
  ['subscriptions', 'Subscriptions|我的订阅', Rss],
  ['notifications', 'Notifications|消息通知', Bell],
]
const tab = computed(() => tabs.find((a) => a[0] === route.params.tab) || tabs[0])
const q = ref({}),
  limit = ref(12)
const list = computed(() => {
  const key = tab.value[0]
  if (key === 'mine') return e.personal.filter((r) => matches(r, q.value))
  if (key === 'subscriptions') return e.rows.filter((r) => e.s.subs.includes(r.cat))
  if (key === 'replies') return e.personal.filter((r) => r.state >= 2)
  if (key === 'comments') return []
  return (e.s[key] || []).slice().reverse().map(e.find).filter(Boolean)
})
const comments = computed(() =>
  [...e.s.comments, ...e.thread(e.find(119994)).filter((c) => c.key === 'mine')].filter(
    (c) => !e.s.removed.includes(c.key) && e.find(c.id),
  ),
)
function read(n) {
  if (!e.s.seen.includes(n.key)) e.s.seen.push(n.key)
  router.push('/item/' + n.id + '#' + (n.anchor === 'reply' ? 'c-reply' : n.anchor))
}
const profile = reactive({ ...e.s.profile }),
  dialog = ref(false),
  form = ref()
function save() {
  if (!form.value.validate()) return
  e.s.profile = { ...profile, name: profile.name.trim() }
  dialog.value = false
  ok('Profile updated|资料已更新')
}
const fields = [
  { key: 'name', name: 'Name|姓名', required: true, max: 24, class: 'full' },
  {
    key: 'email',
    name: 'Demo email|演示邮箱',
    class: 'full',
    required: true,
    rule: (v) => (!/^\S+@\S+\.\S+$/.test(v) ? 'Invalid email|邮箱格式错误' : ''),
  },
]
</script>
<template>
  <div>
    <div class="pagetitle">
      <h1>{{ t('My space|个人中心') }}</h1>
      <router-link class="btn primary" to="/submit"
        ><Plus :size="17" />{{ t('Submit feedback|提报意见') }}</router-link
      >
    </div>
    <div class="space">
      <aside class="card panel">
        <div class="row">
          <Avatar :id="0" :size="44" /><b>{{ e.s.profile.name }}</b
          ><button
            class="icon right"
            @click="
              Object.assign(profile, e.s.profile);
              dialog = true
            "
            :title="t('Edit profile|编辑资料')"
          >
            <Pencil :size="16" />
          </button>
        </div>
        <router-link
          v-for="[key, text, icon] in tabs"
          :key="key"
          :to="'/me/' + key"
          :class="{ chosen: key === tab[0] }"
          @click="limit = 12"
          ><component :is="icon" :size="18" />{{ t(text)
          }}<b class="right" v-if="key === 'notifications' && e.unread">{{ e.unread }}</b></router-link
        >
      </aside>
      <section class="card panel">
        <div class="row sectiontitle">
          <h2>{{ t(tab[1]) }}</h2>
          <button
            class="link right"
            v-if="tab[0] === 'notifications' && e.unread"
            @click="e.s.seen = e.notes.map((n) => n.key)"
          >
            {{ t('Mark all as read|全部标为已读') }}
          </button>
        </div>
        <template v-if="tab[0] === 'notifications'"
          ><button class="item" v-for="n of e.notes" :key="n.key" @click="read(n)">
            <div>
              <b>{{ t(n.text) }}</b
              ><small>{{ label(e.find(n.id)) }}</small>
            </div>
            <i class="dot right" v-if="!e.s.seen.includes(n.key)" /></button
        ></template>
        <template v-else-if="tab[0] === 'comments'"
          ><router-link class="item" v-for="c of comments" :key="c.key" :to="'/item/' + c.id + '#c-' + c.key"
            ><div>
              <b>{{ c.original ? c.text : t(c.text) }}</b
              ><small>{{ label(e.find(c.id)) }}</small>
            </div>
            <ChevronRight :size="16"
          /></router-link>
          <div v-if="!comments.length" class="empty">{{ t('No comments yet|暂无评论') }}</div></template
        >
        <template v-else>
          <div class="row choices" v-if="tab[0] === 'subscriptions'">
            <button
              v-for="(c, i) of cats"
              :key="c"
              class="btn"
              :class="e.s.subs.includes(i) ? 'primary' : 'secondary'"
              @click="e.toggle('subs', i)"
            >
              <Check v-if="e.s.subs.includes(i)" :size="15" /><Plus v-else :size="15" />{{ t(c) }}
            </button>
          </div>
          <template v-if="tab[0] === 'mine'"
            ><SearchPanel compact :query="q" @search="q = $event" />
            <router-link v-if="e.s.draft" class="item link" to="/submit"
              >{{ t('Continue draft|继续编辑草稿') }} · {{ e.s.draft.title
              }}<Pencil :size="17" /></router-link
          ></template>
          <router-link v-if="tab[0] === 'replies'" class="item" to="/item/119994#c-reply"
            ><div>
              <b>{{ t('Aisha replied to your comment|Aisha 回复了你的评论') }}</b
              ><small>{{ t('Yes, just past the seating area.|对，就在休息区旁。') }}</small>
            </div>
            <ChevronRight :size="16"
          /></router-link>
          <router-link v-for="r in list.slice(0, limit)" :key="r.id" class="item" :to="'/item/' + r.id"
            ><div>
              <b>{{ label(r) }}</b
              ><small>{{
                tab[0] === 'replies'
                  ? t(r.response)
                  : t(cats[r.cat]) + ' · ' + date(r.time) + (r.anon ? ' · ' + t('Anonymous|匿名') : '')
              }}</small>
            </div>
            <StatusTag class="right" :state="r.state" /><ChevronRight :size="17"
          /></router-link>
          <div v-if="!list.length" class="empty">{{ t('No feedback to show here yet.|暂无相关意见') }}</div>
          <button v-if="list.length > limit" class="link gap" @click="limit += 12">
            {{ t('Load more|加载更多') }}
          </button></template
        >
      </section>
    </div>
    <el-dialog width="440" :title="t('Edit profile|编辑资料')" v-model="dialog"
      ><BaseForm ref="form" :fields="fields" :model="profile" /><template #footer
        ><BaseButton :action="save">{{ t('Save|保存') }}</BaseButton></template
      ></el-dialog
    >
  </div>
</template>
