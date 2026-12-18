<script setup lang="ts">
import IconField from 'primevue/iconfield'
import InputIcon from 'primevue/inputicon'
import InputText from 'primevue/inputtext'
import { ref, watch } from 'vue'
import { useDebouncedRef } from '@/shared/lib'

const props = defineProps<{
  modelValue: string
}>()

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const text = ref(props.modelValue)
const debouncedText = useDebouncedRef(text, 400)

watch(debouncedText, (value) => {
  const trimmed = value.trim()
  if (trimmed !== props.modelValue) emit('update:modelValue', trimmed)
})

watch(
  () => props.modelValue,
  (value) => {
    if (value !== text.value.trim()) text.value = value
  },
)
</script>

<template>
  <IconField class="search-recipes">
    <InputIcon class="pi pi-search" />
    <InputText
      v-model="text"
      class="search-recipes__input"
      type="search"
      placeholder="Пошук рецептів"
      aria-label="Пошук рецептів"
    />
  </IconField>
</template>

<style scoped lang="scss">
.search-recipes {
  flex: 1 1 240px;

  &__input {
    width: 100%;
  }
}
</style>
