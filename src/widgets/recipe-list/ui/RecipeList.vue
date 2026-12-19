<script setup lang="ts">
import { RecipeCard, type Recipe } from '@/entities/recipe'
import { ToggleFavoriteButton } from '@/features/toggle-favorite'

defineProps<{
  recipes: Recipe[]
}>()
</script>

<template>
  <ul class="recipe-list">
    <li v-for="recipe in recipes" :key="recipe.id" class="recipe-list__item">
      <RecipeCard :recipe="recipe">
        <template #actions>
          <ToggleFavoriteButton :recipe-id="recipe.id" />
        </template>
      </RecipeCard>
    </li>
  </ul>
</template>

<style scoped lang="scss">
.recipe-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
  gap: 16px;
  margin: 0;
  padding: 0;
  list-style: none;

  &__item {
    display: flex;

    > * {
      flex: 1;
    }
  }
}
</style>
