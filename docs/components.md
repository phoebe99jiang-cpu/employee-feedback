# Echo component guide

All components use Vue 3 single-file components and JavaScript. Localised strings use an English label followed by a pipe and its Chinese translation. User input is rendered as plain text and is never parsed as HTML.

| Component | Interface | Example |
| --- | --- | --- |
| BaseForm | Receives a reactive model and field descriptors. Each descriptor can set key, name, required, max, placeholder, lines, options, values, disabled, change and rule. Exposes validate(). | Editor builds the campus options from region and resets dependent fields on change. Space reuses the form for profile editing. |
| SearchPanel | Receives query and optional compact mode. Emits search with key, cat, park, state and half-open date range. | Board updates URL parameters and executes a paged query. My feedback applies the same filter locally. |
| BaseButton | Receives an action function, optional confirmation text and kind. Keeps the button disabled until a returned promise settles. | Detail confirms withdrawal and comment deletion. |
| FileUpload | Receives an editable files array or readonly mode. Exposes pending() so a form cannot commit an unfinished attachment. | Editor accepts up to five JPG, PNG, WebP or PDF files of 10 MB each. Detail previews stored blobs. |
| DataTable | Receives rows, columns, optional span method, total, page and size. Emits sort, filter, page and size. Named scoped slots receive row. | Board renders the subject as a link. Analytics nests category columns and merges contiguous region labels. |
| StatusTag | Receives state from 0 to 4. Text accompanies each colour. | Used in lists and detail. |
| ChartContainer | Receives ECharts options and owns its chart instance, ResizeObserver, activation resize and disposal. | RatingChart renders the ring and accessible numerical legend. |
| Actions | Receives a post as r. | Feed and detail share like, save and discussion controls. |

## Example

```vue
<script setup>
import {reactive,ref} from 'vue'
import BaseForm from '../src/components/BaseForm.vue'
import BaseButton from '../src/components/BaseButton.vue'
const form=ref()
const model=reactive({title:''})
const fields=[{key:'title',name:'Title|标题',required:true,max:120}]
async function save(){
  if(!form.value.validate()) return
  // Return the persistence promise here.
}
</script>
<template>
  <BaseForm ref="form" :model="model" :fields="fields"/>
  <BaseButton :action="save" confirm="Save changes?|保存修改？">Save</BaseButton>
</template>
```

Validation rules return a bilingual error string or a falsy value. Select options use numeric indexes unless explicit values are provided. Index 0 is valid. The upper date limit is midnight after the final selected date.
