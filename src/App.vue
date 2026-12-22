<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import zh from 'element-plus/es/locale/lang/zh-cn'
import en from 'element-plus/es/locale/lang/en'
import {
  House,
  MessagesSquare,
  ChartNoAxesCombined,
  UserRound,
  Bell,
  Globe,
  ChevronDown,
  RotateCcw,
} from '@lucide/vue'
import { useEcho, lang, resetDemo } from './store'
const store = useEcho(),
  route = useRoute()
const opened = ref(false)
watch(
  () => route.fullPath,
  () => (opened.value = false),
)
const nav = [
  ['/', 'Home|首页', House],
  ['/board', 'Feedback|意见大厅', MessagesSquare],
  ['/analytics', 'Analytics|数据统计', ChartNoAxesCombined],
  ['/me', 'My space|个人中心', UserRound],
]
const active = computed(() =>
  route.path.startsWith('/me') ? '/me' : route.path.startsWith('/item') ? '/board' : route.path,
)
</script>
<template>
  <el-config-provider :locale="lang === 'en' ? en : zh">
    <header>
      <div class="wrap bar">
        <router-link class="brand" to="/"
          ><svg width="36" height="36" viewBox="0 0 36 36" fill="none">
            <path fill="#008d7c" d="M2 17A16 16 0 1 1 11 31.5L2 34L4.5 26A16 16 0 0 1 2 17" />
            <path
              d="M10 16v4m5-9v13m5-15v17m5-13v8"
              stroke="white"
              stroke-width="2.8"
              stroke-linecap="round"
            /></svg
          >Echo</router-link
        >
        <nav>
          <router-link
            v-for="[path, text, icon] of nav"
            :key="path"
            :to="path"
            :class="{ active: active === path }"
            ><component :is="icon" :size="18" />{{ t(text) }}</router-link
          >
        </nav>
        <div class="tools">
          <button
            class="icon"
            :title="t('Switch to Chinese|切换为英文')"
            @click="lang = lang === 'en' ? 'zh' : 'en'"
          >
            <Globe :size="18" />{{ lang === 'en' ? 'EN' : '中文' }}</button
          ><router-link class="icon bell" to="/me/notifications" :title="t('Notifications|通知')"
            ><Bell :size="20" /><b v-if="store.unread">{{ store.unread }}</b></router-link
          >
          <div
            class="profileMenu"
            @keydown.esc="opened = false"
            @focusout="!$event.currentTarget.contains($event.relatedTarget) && (opened = false)"
          >
            <button class="person" :aria-expanded="opened" @click="opened = !opened">
              <Avatar :id="0" :size="35" />{{ store.s.profile.name }}<ChevronDown :size="15" />
            </button>
            <div v-if="opened" class="card menuList">
              <router-link to="/me" @click="opened = false"
                ><UserRound :size="16" />{{ t('My space|个人中心') }}</router-link
              >
              <button
                @click="
                  opened = false;
                  resetDemo()
                "
              >
                <RotateCcw :size="16" />{{ t('Reset demo|重置演示') }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
    <main class="wrap">
      <router-view v-slot="{ Component, route: r }"
        ><keep-alive include="Home,Board"
          ><component :is="Component" :key="r.path.startsWith('/me') ? '/me' : r.path" /></keep-alive
      ></router-view>
    </main>
  </el-config-provider>
</template>
