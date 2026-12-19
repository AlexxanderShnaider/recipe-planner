<script setup lang="ts">
import Button from 'primevue/button'
import { DIFFICULTY_LABELS } from '@/entities/recipe'
import { CreateRecipeForm, useMyRecipesStore } from '@/features/create-recipe'
import { AppPageHeader, AppStateBlock } from '@/shared/ui'

const myRecipes = useMyRecipesStore()
</script>

<template>
  <section class="my-recipes">
    <AppPageHeader title="Мої рецепти" subtitle="Створіть власний рецепт" />

    <div class="card">
      <CreateRecipeForm />
    </div>

    <h2 class="my-recipes__title">Створені рецепти</h2>
    <AppStateBlock v-if="myRecipes.recipes.length === 0" status="empty" message="Ви ще не створили жодного рецепта" />

    <ul v-else class="my-recipes__list">
      <li v-for="recipe in myRecipes.recipes" :key="recipe.id" class="my-recipes__item card">
        <div>
          <h3 class="my-recipes__name">
            <RouterLink
              class="my-recipes__link"
              :to="{ name: 'my-recipe-details', params: { id: recipe.id } }"
            >
              {{ recipe.name }}
            </RouterLink>
          </h3>
          <p class="my-recipes__meta">
            {{ recipe.cuisine }} · {{ DIFFICULTY_LABELS[recipe.difficulty] }} · {{ recipe.prepTime }} хв ·
            {{ recipe.servings }} порц. · {{ recipe.ingredients.length }} інгредієнтів
          </p>
        </div>
        <Button
          icon="pi pi-trash"
          severity="danger"
          text
          rounded
          aria-label="Видалити рецепт"
          @click="myRecipes.remove(recipe.id)"
        />
      </li>
    </ul>
  </section>
</template>

<style scoped lang="scss">
.my-recipes {
  display: flex;
  flex-direction: column;
  gap: 16px;

  &__title {
    margin: 8px 0 0;
    font-size: 1.2rem;
  }

  &__list {
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  &__item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }

  &__name {
    margin: 0;
    font-size: 1.05rem;
  }

  &__link {
    color: var(--p-primary-color);
    text-decoration: none;

    &:hover {
      text-decoration: underline;
    }
  }

  &__meta {
    margin: 4px 0 0;
    color: var(--p-text-muted-color);
    font-size: 0.9rem;
  }
}
</style>
