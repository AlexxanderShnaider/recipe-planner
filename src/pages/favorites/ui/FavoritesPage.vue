<script setup lang="ts">
import { computed } from 'vue'
import { AppPageHeader, AppStateBlock } from '@/shared/ui'
import { RecipeList } from '@/widgets/recipe-list'
import { useFavoriteRecipes } from '../model/useFavoriteRecipes'

const { data, status, error, retry } = useFavoriteRecipes()
const recipes = computed(() => data.value ?? [])
</script>

<template>
  <section class="favorites-page">
    <AppPageHeader title="Обране" subtitle="Рецепти, які ви позначили сердечком" />

    <AppStateBlock v-if="status === 'loading'" status="loading" />
    <AppStateBlock v-else-if="status === 'error'" status="error" :message="error" @retry="retry" />
    <AppStateBlock v-else-if="recipes.length === 0" status="empty" message="В обраному поки порожньо">
      <RouterLink :to="{ name: 'recipes' }">Перейти до каталогу →</RouterLink>
    </AppStateBlock>
    <RecipeList v-else :recipes="recipes" />
  </section>
</template>

<style scoped lang="scss">
.favorites-page {
  display: flex;
  flex-direction: column;
  gap: 18px;
}
</style>
