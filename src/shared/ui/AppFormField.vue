<script setup lang="ts">
defineProps<{
  label: string
  inputId: string
  error?: string
}>()
</script>

<template>
  <div class="form-field">
    <label class="form-field__label" :for="inputId">{{ label }}</label>
    <slot />
    <small v-if="error" class="form-field__error">{{ error }}</small>
  </div>
</template>

<style scoped lang="scss">
.form-field {
  display: flex;
  flex-direction: column;
  gap: 6px;

  &__label {
    font-size: 0.9rem;
    font-weight: 600;
  }

  &__error {
    color: var(--p-red-500);
  }
}
</style>
