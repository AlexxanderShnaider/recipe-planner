<script setup lang="ts">
import Badge from 'primevue/badge'
import { useMealPlanStore } from '@/entities/meal-plan'
import { useFavoritesStore } from '@/features/toggle-favorite'
import { ThemeToggle } from '@/features/toggle-theme'
import { APP_NAME } from '@/shared/config'

const favorites = useFavoritesStore()
const mealPlan = useMealPlanStore()
</script>

<template>
  <header class="app-header">
    <RouterLink class="app-header__logo" :to="{ name: 'recipes' }">🍳 {{ APP_NAME }}</RouterLink>

    <nav class="app-header__nav" aria-label="Головна навігація">
      <RouterLink class="app-header__link" :to="{ name: 'recipes' }">Рецепти</RouterLink>
      <RouterLink class="app-header__link" :to="{ name: 'favorites' }">
        Обране
        <Badge v-if="favorites.count" :value="favorites.count" size="small" />
      </RouterLink>
      <RouterLink class="app-header__link" :to="{ name: 'meal-plan' }">
        План
        <Badge v-if="mealPlan.totalCount" :value="mealPlan.totalCount" size="small" severity="secondary" />
      </RouterLink>
      <RouterLink class="app-header__link" :to="{ name: 'my-recipes' }">Мої рецепти</RouterLink>
    </nav>

    <ThemeToggle />
  </header>
</template>

<style scoped lang="scss">
.app-header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 20px;
  padding: 14px 0;
  border-bottom: 1px solid var(--p-content-border-color);

  &__logo {
    color: inherit;
    font-size: 1.15rem;
    font-weight: 700;
    text-decoration: none;
  }

  &__nav {
    display: flex;
    flex: 1;
    flex-wrap: wrap;
    gap: 4px;
  }

  &__link {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 6px 12px;
    border-radius: 8px;
    color: inherit;
    text-decoration: none;

    &:hover {
      background: var(--p-content-hover-background);
    }

    &.active {
      background: var(--p-primary-color);
      color: var(--p-primary-contrast-color);
    }
  }

  @media (max-width: 640px) {
    justify-content: space-between;

    &__nav {
      flex-basis: 100%;
      order: 3;
    }
  }
}
</style>
