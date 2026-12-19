import { storeToRefs } from 'pinia'
import { recipeRepository } from '@/entities/recipe'
import { useFavoritesStore } from '@/features/toggle-favorite'
import { useAsyncData } from '@/shared/lib'

export function useFavoriteRecipes() {
  const { ids } = storeToRefs(useFavoritesStore())

  return useAsyncData(
    () => [...ids.value],
    (list, signal) => Promise.all(list.map((id) => recipeRepository.getById(id, signal))),
  )
}
