<script setup>
import { reactive } from 'vue'
import { t } from '../store'
const p = defineProps({ fields: Array, model: Object })
const errors = reactive({})
function validate() {
  let valid = true
  for (const f of p.fields) {
    const v = p.model[f.key]
    const msg = f.required && !String(v ?? '').trim() ? 'Required|必填项' : f.rule?.(v)
    errors[f.key] = msg
    if (msg) valid = false
  }
  return valid
}
function update(f) {
  errors[f.key] = ''
  f.change?.()
}
defineExpose({ validate })
</script>
<template>
  <div class="fields">
    <div v-for="f in fields" :key="f.key" class="field" :class="f.class">
      <label :for="'form-' + f.key">{{ t(f.name) }}<em v-if="f.required"> *</em></label>
      <el-select
        v-if="f.options"
        :id="'form-' + f.key"
        v-model="model[f.key]"
        :disabled="f.disabled"
        :clearable="!f.required"
        :placeholder="t(f.placeholder || 'Select|请选择')"
        @change="update(f)"
        ><el-option v-for="(x, i) in f.options" :key="i" :value="f.values?.[i] ?? i" :label="t(x)"
      /></el-select>
      <template v-else-if="f.lines">
        <textarea
          :id="'form-' + f.key"
          v-model="model[f.key]"
          :maxlength="f.max"
          :rows="f.lines"
          :placeholder="t(f.placeholder || '')"
          @input="update(f)"
        /><small>{{ model[f.key]?.length || 0 }} / {{ f.max }}</small></template
      >
      <input
        v-else
        :id="'form-' + f.key"
        class="input"
        :type="f.type || 'text'"
        v-model="model[f.key]"
        :maxlength="f.max || 100"
        :placeholder="t(f.placeholder || '')"
        @input="update(f)"
      />
      <div v-if="errors[f.key]" class="error">{{ t(errors[f.key]) }}</div>
    </div>
  </div>
</template>
