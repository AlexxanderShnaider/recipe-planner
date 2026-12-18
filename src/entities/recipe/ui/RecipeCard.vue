<script setup lang="ts">
import Tag from 'primevue/tag'
import { DIFFICULTY_LABELS, type Recipe } from '../model/types'

defineProps<{
  recipe: Recipe
}>()
</script>

<template>
  <article class="recipe-card">
    <RouterLink class="recipe-card__link" :to="{ name: 'recipe-details', params: { id: recipe.id } }">
      <img
        v-if="recipe.image"
        class="recipe-card__image"
        :src="recipe.image"
        :alt="recipe.name"
        loading="lazy"
      />
      <div class="recipe-card__body">
        <h3 class="recipe-card__title">{{ recipe.name }}</h3>
        <p class="recipe-card__meta">
          {{ recipe.cuisine }} · {{ recipe.prepTime + recipe.cookTime }} хв · ★ {{ recipe.rating }}
        </p>
        <Tag :value="DIFFICULTY_LABELS[recipe.difficulty]" severity="secondary" />
      </div>
    </RouterLink>
    <div v-if="$slots.actions" class="recipe-card__actions">
      <slot name="actions" />
    </div>
  </article>
</template>

<style scoped lang="scss">
.recipe-card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid var(--p-content-border-color);
  border-radius: 12px;
  background: var(--p-content-background);

  &__link {
    flex: 1;
    color: inherit;
    text-decoration: none;

    &:hover .recipe-card__title {
      color: var(--p-primary-color);
    }
  }

  &__image {
    display: block;
    width: 100%;
    aspect-ratio: 4 / 3;
    object-fit: cover;
  }

  &__body {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 6px;
    padding: 12px 14px;
  }

  &__title {
    margin: 0;
    font-size: 1.05rem;
  }

  &__meta {
    margin: 0;
    color: var(--p-text-muted-color);
    font-size: 0.9rem;
  }

  &__actions {
    padding: 0 14px 12px;
  }
}
</style>
