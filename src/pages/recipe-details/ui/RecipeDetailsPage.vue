<script setup lang="ts">
import Tag from 'primevue/tag'
import { computed } from 'vue'
import { DIFFICULTY_LABELS, useRecipeDetails } from '@/entities/recipe'
import { AddToMealPlanForm } from '@/features/add-to-meal-plan'
import { useMyRecipesStore } from '@/features/create-recipe'
import { ToggleFavoriteButton } from '@/features/toggle-favorite'
import { AppPageHeader, AppStateBlock } from '@/shared/ui'

const props = defineProps<{
  id: number
  local?: boolean
}>()

const myRecipes = useMyRecipesStore()
const { data: remoteRecipe, status, error, retry } = useRecipeDetails(() =>
  props.local ? null : props.id,
)
const recipe = computed(() =>
  props.local
    ? (myRecipes.recipes.find((item) => item.id === props.id) ?? null)
    : remoteRecipe.value,
)
</script>

<template>
  <section class="recipe-page">
    <RouterLink class="recipe-page__back" :to="{ name: local ? 'my-recipes' : 'recipes' }">
      {{ local ? '← До моїх рецептів' : '← До каталогу' }}
    </RouterLink>

    <AppStateBlock
      v-if="!local && status === 'loading'"
      status="loading"
      message="Завантаження рецепта…"
    />
    <AppStateBlock
      v-else-if="!local && status === 'error'"
      status="error"
      :message="error"
      @retry="retry"
    />

    <template v-else-if="recipe">
      <AppPageHeader
        :title="recipe.name"
        :subtitle="local ? recipe.cuisine : `${recipe.cuisine} · ★ ${recipe.rating} (${recipe.reviewCount})`"
      >
        <template v-if="!local" #actions>
          <ToggleFavoriteButton :recipe-id="recipe.id" />
        </template>
      </AppPageHeader>

      <div class="recipe-page__top" :class="{ 'recipe-page__top--local': local }">
        <img v-if="!local && recipe.image" class="recipe-page__image" :src="recipe.image" :alt="recipe.name" />
        <div class="recipe-page__facts card">
          <dl class="recipe-page__list">
            <dt>Складність</dt>
            <dd>{{ DIFFICULTY_LABELS[recipe.difficulty] }}</dd>
            <dt>{{ local ? 'Час' : 'Підготовка' }}</dt>
            <dd>{{ recipe.prepTime }} хв</dd>
            <template v-if="!local">
              <dt>Приготування</dt>
              <dd>{{ recipe.cookTime }} хв</dd>
            </template>
            <dt>Порції</dt>
            <dd>{{ recipe.servings }}</dd>
            <template v-if="!local">
              <dt>Калорії</dt>
              <dd>{{ recipe.calories }} ккал / порція</dd>
            </template>
          </dl>
          <div v-if="!local" class="recipe-page__tags">
            <RouterLink
              v-for="tag in recipe.tags"
              :key="tag"
              :to="{ name: 'recipes', query: { tag } }"
            >
              <Tag :value="tag" severity="secondary" />
            </RouterLink>
          </div>
        </div>
      </div>

      <div class="recipe-page__columns">
        <div class="card">
          <h2 class="recipe-page__subtitle">Інгредієнти</h2>
          <ul>
            <li v-for="item in recipe.ingredients" :key="item">{{ item }}</li>
          </ul>
        </div>
        <div class="card">
          <h2 class="recipe-page__subtitle">Приготування</h2>
          <ol>
            <li v-for="step in recipe.instructions" :key="step">{{ step }}</li>
          </ol>
        </div>
      </div>

      <div class="card">
        <AddToMealPlanForm
          :recipe-id="recipe.id"
          :recipe-name="recipe.name"
          :default-servings="recipe.servings"
          :local="local"
        />
      </div>
    </template>
    <AppStateBlock v-else status="empty" message="Рецепт не знайдено" />
  </section>
</template>

<style scoped lang="scss">
.recipe-page {
  display: flex;
  flex-direction: column;
  gap: 18px;

  &__back {
    color: var(--p-primary-color);
    text-decoration: none;
  }

  &__top {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 16px;

    &--local {
      grid-template-columns: 1fr;
    }
  }

  &__image {
    width: 100%;
    border-radius: 12px;
    aspect-ratio: 4 / 3;
    object-fit: cover;
  }

  &__list {
    display: grid;
    grid-template-columns: 120px 1fr;
    gap: 8px 12px;
    margin: 0 0 16px;

    dt {
      color: var(--p-text-muted-color);
    }

    dd {
      margin: 0;
    }
  }

  &__tags {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }

  &__columns {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
    gap: 16px;
  }

  &__subtitle {
    margin: 0 0 8px;
    font-size: 1.15rem;
  }

  @media (max-width: 720px) {
    &__top,
    &__columns {
      grid-template-columns: 1fr;
    }
  }
}
</style>
