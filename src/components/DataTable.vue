<script setup>
defineProps({ rows: Array, columns: Array, total: Number, page: Number, size: Number, span: Function })
defineEmits(['page', 'sort', 'size', 'filter'])
</script>
<template>
  <el-table
    :data="rows"
    :span-method="span"
    @sort-change="$emit('sort', $event)"
    @filter-change="$emit('filter', $event)"
    row-key="id"
  >
    <el-table-column
      v-for="c in columns"
      :key="c.key"
      :prop="c.key"
      :column-key="c.key"
      :label="t(c.name)"
      :width="c.width"
      :min-width="c.min"
      :filters="c.filters"
      :sortable="c.sort || false"
      :align="c.align || 'left'"
    >
      <template v-if="c.children" #default
        ><el-table-column
          v-for="sub in c.children"
          :key="sub.key"
          :prop="sub.key"
          :label="t(sub.name)"
          align="center"
          :sortable="sub.sort || false"
      /></template>
      <template v-else #default="{ row }"
        ><slot v-if="row && row.id != null" :name="c.key" :row="row">{{ row[c.key] }}</slot></template
      >
    </el-table-column></el-table
  >
  <el-pagination
    v-if="total"
    :page-sizes="[10, 20, 50]"
    :page-size="size"
    :current-page="page"
    layout="total, sizes, prev, pager, next, jumper"
    :total="total"
    @update:current-page="$emit('page', $event)"
    @update:page-size="$emit('size', $event)"
  />
</template>
