import { useAsyncData } from '@/shared/lib'
import { recipeRepository } from '../api/recipeRepository'
import type { Recipe, RecipeListParams } from './types'

export function useRecipes(params: () => RecipeListParams) {
  return useAsyncData(params, (p, signal) => recipeRepository.getList(p, signal))
}

export function useRecipeDetails(id: () => number | null) {
  return useAsyncData<number | null, Recipe | null>(id, (value, signal) =>
    value === null ? Promise.resolve(null) : recipeRepository.getById(value, signal),
  )
}

export function useRecipeTags() {
  return useAsyncData(
    () => null,
    (_params, signal) => recipeRepository.getTags(signal),
  )
}
