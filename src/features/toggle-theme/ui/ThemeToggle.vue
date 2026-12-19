<script setup lang="ts">
import Button from 'primevue/button'
import { watchEffect } from 'vue'
import { useThemeStore } from '../model/theme.store'

const theme = useThemeStore()

// Клас app-dark на <html> вмикає темну тему PrimeVue (darkModeSelector у app/providers/ui.ts)
watchEffect(() => {
  document.documentElement.classList.toggle('app-dark', theme.isDark)
})
</script>

<template>
  <Button
    :icon="theme.isDark ? 'pi pi-sun' : 'pi pi-moon'"
    severity="secondary"
    text
    rounded
    :aria-label="theme.isDark ? 'Світла тема' : 'Темна тема'"
    @click="theme.toggle()"
  />
</template>
