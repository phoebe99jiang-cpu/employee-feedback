<script setup>
import { ref, onMounted, onBeforeUnmount, watch } from 'vue'
import { CloudUpload, FileText, Trash2, RotateCcw, Download } from '@lucide/vue'
import { ElMessage } from 'element-plus'
import { fileStore, ask, t } from '../store'
const p = defineProps({ files: Array, readonly: Boolean })
const uploads = ref([]),
  input = ref(),
  urls = ref({})
const pending = () => uploads.value.length > 0
defineExpose({ pending })
async function restore() {
  const db = await fileStore()
  for (const file of p.files)
    if (!urls.value[file.key]) {
      const blob = await db.get('files', file.key)
      if (blob) urls.value[file.key] = URL.createObjectURL(blob)
    }
}
onMounted(restore)
watch(() => p.files.map((f) => f.key), restore)
onBeforeUnmount(() => Object.values(urls.value).forEach((u) => URL.revokeObjectURL(u)))
async function write(item) {
  if (item.active) return
  item.active = true
  item.error = false
  item.progress = 0
  try {
    for (const step of [20, 50, 80]) {
      await new Promise((r) => setTimeout(r, 120))
      item.progress = step
    }
    const db = await fileStore()
    await db.put('files', item.file, item.key)
    p.files.push({ key: item.key, name: item.file.name, type: item.file.type, size: item.file.size })
    uploads.value = uploads.value.filter((x) => x.key !== item.key)
  } catch {
    item.error = true
  } finally {
    item.active = false
  }
}
async function pick(list) {
  for (const file of Array.from(list)) {
    if (p.files.length + uploads.value.length >= 5) {
      ElMessage.warning(t('Maximum 5 files|最多上传五个文件'))
      break
    }
    if (
      !['image/jpeg', 'image/png', 'image/webp', 'application/pdf'].includes(file.type) ||
      file.size > 10485760 ||
      file.size === 0
    ) {
      ElMessage.warning(
        t(
          'Choose a non-empty JPG, PNG, WebP or PDF up to 10 MB.|仅支持非空 JPG、PNG、WebP 或 PDF，每份不超过 10 MB。',
        ),
      )
      continue
    }
    uploads.value.push({ key: crypto.randomUUID(), file, progress: 0 })
    write(uploads.value.at(-1))
  }
  input.value.value = ''
}
async function remove(i) {
  if (await ask(t('Remove this attachment?|移除此附件？'))) p.files.splice(i, 1)
}
</script>
<template>
  <div>
    <input
      v-if="!readonly"
      type="file"
      hidden
      ref="input"
      multiple
      accept="image/jpeg,image/png,image/webp,application/pdf"
      @change="pick($event.target.files)"
    />
    <button
      type="button"
      v-if="!readonly"
      class="drop"
      @dragover.prevent
      @drop.prevent="pick($event.dataTransfer.files)"
      @click="input.click()"
    >
      <CloudUpload :size="24" />{{ t('Choose files or drop them here|选择文件或拖动到此处')
      }}<small>JPG, PNG, WebP, PDF · {{ t('Up to 5 files, 10 MB each|最多 5 个，每个 10 MB') }}</small>
    </button>
    <div class="row attachment" v-for="f in uploads" :key="f.key">
      {{ f.file.name }}<progress :value="f.progress" max="100" /><template v-if="f.error"
        ><span class="error">{{ t('Could not save|保存失败') }}</span
        ><button @click="write(f)"><RotateCcw :size="16" /></button
        ><button @click="uploads.splice(uploads.indexOf(f), 1)"><Trash2 :size="16" /></button
      ></template>
    </div>
    <div class="row attachment" v-for="(f, i) in files" :key="f.key">
      <el-image
        v-if="f.type.startsWith('image') && urls[f.key]"
        :src="urls[f.key]"
        fit="cover"
        :preview-src-list="[urls[f.key]]"
        preview-teleported
        style="height: 48px; width: 64px; border-radius: 6px"
      /><FileText v-else :size="20" />
      <a v-if="urls[f.key]" class="link" :href="urls[f.key]" target="_blank" rel="noopener">{{
        f.name
      }}</a><span v-else>{{ f.name }}</span
      ><small>{{ Math.ceil(f.size / 1024) }} KB</small>
      <a
        class="right icon"
        v-if="urls[f.key]"
        :href="urls[f.key]"
        :download="f.name"
        :title="t('Download|下载')"
        ><Download :size="16" /></a
      ><button v-if="!readonly" class="icon" :title="t('Remove|删除')" @click="remove(i)">
        <Trash2 :size="16" />
      </button>
    </div>
  </div>
</template>
