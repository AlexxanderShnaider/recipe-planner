<script setup lang="ts">
import Toast from 'primevue/toast'
import { AppHeader } from '@/widgets/app-header'
</script>

<template>
  <div class="layout">
    <AppHeader />
    <main class="layout__main">
      <RouterView v-slot="{ Component }">
        <Transition name="page" mode="out-in">
          <KeepAlive include="RecipesPage">
            <component :is="Component" />
          </KeepAlive>
        </Transition>
      </RouterView>
    </main>
    <Toast position="bottom-right" />
  </div>
</template>

<style scoped lang="scss">
.layout {
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 16px;

  &__main {
    padding: 24px 0 48px;
  }
}
</style>
