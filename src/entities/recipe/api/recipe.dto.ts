export interface RecipeDto {
  id: number
  name: string
  ingredients: string[]
  instructions: string[]
  prepTimeMinutes: number
  cookTimeMinutes: number
  servings: number
  difficulty: string
  cuisine: string
  caloriesPerServing: number
  tags: string[]
  userId: number
  image?: string
  rating: number
  reviewCount: number
  mealType: string[]
}

export interface RecipesResponseDto {
  recipes: RecipeDto[]
  total: number
  skip: number
  limit: number
}

export type CreateRecipeDto = Pick<
  RecipeDto,
  'name' | 'ingredients' | 'instructions' | 'prepTimeMinutes' | 'servings' | 'difficulty' | 'cuisine'
>
