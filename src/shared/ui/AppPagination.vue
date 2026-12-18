<script setup lang="ts">
import Button from 'primevue/button'

const props = defineProps<{
  page: number
  totalPages: number
}>()

const emit = defineEmits<{
  'update:page': [page: number]
}>()

function go(next: number) {
  if (next >= 1 && next <= props.totalPages) emit('update:page', next)
}
</script>

<template>
  <nav v-if="totalPages > 1" class="pagination" aria-label="Сторінки">
    <Button
      icon="pi pi-angle-left"
      severity="secondary"
      outlined
      aria-label="Попередня сторінка"
      :disabled="page <= 1"
      @click="go(page - 1)"
    />
    <span class="pagination__info">{{ page }} з {{ totalPages }}</span>
    <Button
      icon="pi pi-angle-right"
      severity="secondary"
      outlined
      aria-label="Наступна сторінка"
      :disabled="page >= totalPages"
      @click="go(page + 1)"
    />
  </nav>
</template>

<style scoped lang="scss">
.pagination {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;

  &__info {
    color: var(--p-text-muted-color);
  }
}
</style>
