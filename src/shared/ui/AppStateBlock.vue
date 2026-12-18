<script setup lang="ts">
import Button from 'primevue/button'
import ProgressSpinner from 'primevue/progressspinner'

defineProps<{
  status: 'loading' | 'error' | 'empty'
  message?: string
}>()

const emit = defineEmits<{
  retry: []
}>()
</script>

<template>
  <div class="state-block" :class="`state-block--${status}`" :role="status === 'error' ? 'alert' : 'status'">
    <ProgressSpinner v-if="status === 'loading'" class="state-block__spinner" stroke-width="4" />
    <p class="state-block__message">
      {{ message ?? (status === 'loading' ? 'Завантаження…' : 'Нічого не знайдено') }}
    </p>
    <Button
      v-if="status === 'error'"
      label="Спробувати ще раз"
      icon="pi pi-refresh"
      @click="emit('retry')"
    />
    <slot />
  </div>
</template>

<style scoped lang="scss">
.state-block {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding: 40px 16px;
  border: 1px dashed var(--p-content-border-color);
  border-radius: 12px;
  color: var(--p-text-muted-color);
  text-align: center;

  &--error {
    border-color: var(--p-red-400);
    color: var(--p-red-500);
  }

  &__spinner {
    width: 36px;
    height: 36px;
  }

  &__message {
    margin: 0;
  }
}
</style>
