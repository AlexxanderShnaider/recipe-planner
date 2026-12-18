import { useAsyncData } from '@/shared/lib'
import { recipeRepository } from '../api/recipeRepository'
import type { RecipeListParams } from './types'

export function useRecipes(params: () => RecipeListParams) {
  return useAsyncData(params, (p, signal) => recipeRepository.getList(p, signal))
}

export function useRecipeDetails(id: () => number) {
  return useAsyncData(id, (value, signal) => recipeRepository.getById(value, signal))
}

export function useRecipeTags() {
  return useAsyncData(
    () => null,
    (_params, signal) => recipeRepository.getTags(signal),
  )
}
