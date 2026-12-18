import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { Recipe } from '@/entities/recipe'

// Client-owned: рецепти, створені користувачем. DummyJSON відповідає на POST,
// але нічого не зберігає, тому результат запиту тримаємо тут (з persistence)
export const useMyRecipesStore = defineStore(
  'my-recipes',
  () => {
    const recipes = ref<Recipe[]>([])

    function add(recipe: Recipe) {
      recipes.value.unshift(recipe)
    }

    function remove(id: number) {
      recipes.value = recipes.value.filter((item) => item.id !== id)
    }

    return { recipes, add, remove }
  },
  { persist: true },
)
