import { ref } from 'vue'
import { recipeRepository, type NewRecipe, type Recipe } from '@/entities/recipe'
import { getErrorMessage } from '@/shared/api'
import { useMyRecipesStore } from './my-recipes.store'

export function useCreateRecipe() {
  const myRecipes = useMyRecipesStore()
  const isPending = ref(false)
  const error = ref('')
  let lastPayload: NewRecipe | null = null

  async function create(data: NewRecipe): Promise<Recipe | null> {
    lastPayload = data
    isPending.value = true
    error.value = ''
    try {
      const created = await recipeRepository.create(data)
      // id з DummyJSON для нових рецептів однаковий, тому робимо власний унікальний
      const recipe: Recipe = { ...created, id: Date.now() }
      myRecipes.add(recipe)
      return recipe
    } catch (err) {
      error.value = getErrorMessage(err)
      return null
    } finally {
      isPending.value = false
    }
  }

  function retry() {
    return lastPayload ? create(lastPayload) : Promise.resolve(null)
  }

  return { create, retry, isPending, error }
}
