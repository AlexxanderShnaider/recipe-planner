<script setup lang="ts">
import Select from 'primevue/select'
import { computed } from 'vue'
import { useRecipeTags } from '@/entities/recipe'

defineProps<{
  modelValue: string
}>()

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const { data: tags, status, retry } = useRecipeTags()

const options = computed(() => [
  { label: 'Усі теги', value: '' },
  ...(tags.value ?? []).map((tag) => ({ label: tag, value: tag })),
])
</script>

<template>
  <Select
    class="tag-filter"
    :model-value="modelValue"
    :options="options"
    option-label="label"
    option-value="value"
    filter
    :loading="status === 'loading'"
    :placeholder="status === 'error' ? 'Теги недоступні' : 'Усі теги'"
    aria-label="Фільтр за тегом"
    @show="status === 'error' && retry()"
    @update:model-value="emit('update:modelValue', $event ?? '')"
  />
</template>

<style scoped lang="scss">
.tag-filter {
  flex: 0 1 200px;
}
</style>
