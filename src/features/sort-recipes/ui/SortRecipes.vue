<script setup lang="ts">
import Select from 'primevue/select'
import { RECIPE_SORTS, RECIPE_SORT_LABELS, type RecipeSort } from '@/entities/recipe'

defineProps<{
  modelValue: RecipeSort
}>()

const emit = defineEmits<{
  'update:modelValue': [value: RecipeSort]
}>()

const options = RECIPE_SORTS.map((value) => ({ label: RECIPE_SORT_LABELS[value], value }))
</script>

<template>
  <Select
    class="sort-recipes"
    :model-value="modelValue"
    :options="options"
    option-label="label"
    option-value="value"
    aria-label="Сортування"
    @update:model-value="emit('update:modelValue', $event)"
  />
</template>

<style scoped lang="scss">
.sort-recipes {
  flex: 0 1 200px;
}
</style>
