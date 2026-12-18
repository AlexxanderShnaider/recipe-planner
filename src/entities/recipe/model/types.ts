export type Difficulty = 'easy' | 'medium' | 'hard'

export interface Recipe {
  id: number
  name: string
  image: string | null
  cuisine: string
  difficulty: Difficulty
  prepTime: number // хв
  cookTime: number // хв
  servings: number
  calories: number // на порцію
  rating: number
  reviewCount: number
  tags: string[]
  mealTypes: string[]
  ingredients: string[]
  instructions: string[]
}

export type RecipeSort = 'rating-desc' | 'name-asc' | 'name-desc' | 'time-asc' | 'calories-asc'

export interface RecipeListParams {
  q: string
  tag: string
  sort: RecipeSort
  page: number
  limit: number
}

export interface RecipePage {
  items: Recipe[]
  total: number
}

export interface NewRecipe {
  name: string
  cuisine: string
  difficulty: Difficulty
  prepTime: number
  servings: number
  ingredients: string[]
  instructions: string[]
}

export const DIFFICULTY_LABELS: Record<Difficulty, string> = {
  easy: 'Легко',
  medium: 'Середньо',
  hard: 'Складно',
}

export const RECIPE_SORT_LABELS: Record<RecipeSort, string> = {
  'rating-desc': 'За рейтингом',
  'name-asc': 'Назва А→Я',
  'name-desc': 'Назва Я→А',
  'time-asc': 'Найшвидші',
  'calories-asc': 'Найменш калорійні',
}

export const RECIPE_SORTS = Object.keys(RECIPE_SORT_LABELS) as RecipeSort[]
