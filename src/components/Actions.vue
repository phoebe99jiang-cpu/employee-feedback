<script setup>
import { ThumbsUp, MessageCircle, Bookmark } from '@lucide/vue'
import { useEcho } from '../store'
const p = defineProps({ r: Object })
const e = useEcho()
</script>
<template>
  <div class="actions" @click.stop>
    <button
      :class="{ on: e.liked(r) }"
      :aria-pressed="e.liked(r)"
      :title="t('Like|点赞')"
      @click="e.toggle('likes', r.id)"
    >
      <ThumbsUp :size="17" :fill="e.liked(r) ? 'currentColor' : 'none'" />{{ e.likes(r) }}
    </button>
    <router-link :to="'/item/' + r.id + '#comments'" :title="t('Comments|评论')"
      ><MessageCircle :size="18" />{{ e.thread(r).length }}</router-link
    >
    <button
      class="right"
      :class="{ on: e.s.saves.includes(r.id) }"
      :aria-pressed="e.s.saves.includes(r.id)"
      :title="e.s.saves.includes(r.id) ? t('Unsave|取消收藏') : t('Save|收藏')"
      @click="e.toggle('saves', r.id)"
    >
      <Bookmark :size="18" :fill="e.s.saves.includes(r.id) ? 'currentColor' : 'none'" />
    </button>
  </div>
</template>
