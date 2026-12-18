import { request } from '@/shared/api'
import type { NewRecipe, Recipe, RecipeListParams, RecipePage, RecipeSort } from '../model/types'
import type { RecipeDto, RecipesResponseDto } from './recipe.dto'
import { toCreateRecipeDto, toRecipe } from './recipe.mapper'

const SORT_TO_API: Record<RecipeSort, { sortBy: string; order: 'asc' | 'desc' }> = {
  'rating-desc': { sortBy: 'rating', order: 'desc' },
  'name-asc': { sortBy: 'name', order: 'asc' },
  'name-desc': { sortBy: 'name', order: 'desc' },
  'time-asc': { sortBy: 'cookTimeMinutes', order: 'asc' },
  'calories-asc': { sortBy: 'caloriesPerServing', order: 'asc' },
}

function compare(a: Recipe, b: Recipe, sort: RecipeSort): number {
  switch (sort) {
    case 'name-asc':
      return a.name.localeCompare(b.name)
    case 'name-desc':
      return b.name.localeCompare(a.name)
    case 'time-asc':
      return a.cookTime - b.cookTime
    case 'calories-asc':
      return a.calories - b.calories
    default:
      return b.rating - a.rating
  }
}

export const recipeRepository = {
  async getList(params: RecipeListParams, signal?: AbortSignal): Promise<RecipePage> {
    const { q, tag, sort, page, limit } = params

    // DummyJSON не вміє поєднувати тег із пошуком і сортуванням, тому для тегу беремо
    // всі рецепти цього тегу й робимо пошук / сортування / пагінацію на клієнті
    if (tag) {
      const data = await request<RecipesResponseDto>(
        `/recipes/tag/${encodeURIComponent(tag)}?limit=0`,
        { signal },
      )
      const query = q.toLowerCase()
      const filtered = data.recipes
        .map(toRecipe)
        .filter((r) => !query || r.name.toLowerCase().includes(query))
        .sort((a, b) => compare(a, b, sort))
      const start = (page - 1) * limit
      return { items: filtered.slice(start, start + limit), total: filtered.length }
    }

    const { sortBy, order } = SORT_TO_API[sort]
    const query = new URLSearchParams({
      limit: String(limit),
      skip: String((page - 1) * limit),
      sortBy,
      order,
    })
    if (q) query.set('q', q)
    const path = q ? `/recipes/search?${query}` : `/recipes?${query}`
    const data = await request<RecipesResponseDto>(path, { signal })
    return { items: data.recipes.map(toRecipe), total: data.total }
  },

  async getById(id: number, signal?: AbortSignal): Promise<Recipe> {
    const dto = await request<RecipeDto>(`/recipes/${id}`, { signal })
    return toRecipe(dto)
  },

  async getTags(signal?: AbortSignal): Promise<string[]> {
    return request<string[]>('/recipes/tags', { signal })
  },

  // POST /recipes/add. DummyJSON повертає створений рецепт, але не зберігає його на сервері
  async create(data: NewRecipe): Promise<Recipe> {
    const dto = await request<RecipeDto>('/recipes/add', {
      method: 'POST',
      body: toCreateRecipeDto(data),
    })
    return toRecipe(dto)
  },
}
