import { createApp, watch } from 'vue'
import { createPinia } from 'pinia'
import { createRouter, createWebHashHistory } from 'vue-router'
import {
  ElSelect,
  ElOption,
  ElPagination,
  ElDatePicker,
  ElRate,
  ElDialog,
  ElSwitch,
  ElConfigProvider,
  ElTable,
  ElTableColumn,
  ElImage,
  ElSkeleton,
} from 'element-plus'
import 'element-plus/dist/index.css'
import '@fontsource-variable/plus-jakarta-sans/index.css'
import './style.css'
import App from './App.vue'
import Home from './views/Home.vue'
import Board from './views/Board.vue'
import Editor from './views/Editor.vue'
import Detail from './views/Detail.vue'
import Analytics from './views/Analytics.vue'
import Space from './views/Space.vue'
import { lang, t, label, date, ago, fmt } from './store.js'
import { cats, states, parks, sites } from './data.js'
import BaseButton from './components/BaseButton.vue'
import StatusTag from './components/StatusTag.vue'
import Avatar from './components/Avatar.vue'
const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', component: Home },
    { path: '/board', component: Board },
    { path: '/submit/:id?', component: Editor },
    { path: '/item/:id', component: Detail },
    { path: '/analytics', component: Analytics },
    { path: '/me/:tab?', component: Space },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
  scrollBehavior(to, from, saved) {
    if (to.hash) return new Promise((resolve) => setTimeout(() => resolve({ el: to.hash, top: 96 }), 160))
    if (to.path === from.path && to.path === '/board') return false
    return saved || { top: 0 }
  },
})
const app = createApp(App)
for (const c of [
  ElSelect,
  ElOption,
  ElPagination,
  ElDatePicker,
  ElRate,
  ElDialog,
  ElSwitch,
  ElConfigProvider,
  ElTable,
  ElTableColumn,
  ElImage,
  ElSkeleton,
])
  app.component(c.name, c)
for (const [n, c] of Object.entries({ BaseButton, StatusTag, Avatar })) app.component(n, c)
Object.assign(app.config.globalProperties, { t, label, date, ago, fmt, cats, states, parks, sites })
watch(
  lang,
  (v) => {
    localStorage.setItem('echo-workplace-v1-lang', v)
    document.documentElement.lang = v
  },
  { immediate: true },
)
app.use(createPinia()).use(router).mount('#app')
