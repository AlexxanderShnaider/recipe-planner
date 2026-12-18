import type { Difficulty, NewRecipe, Recipe } from '../model/types'
import type { CreateRecipeDto, RecipeDto } from './recipe.dto'

function toDifficulty(value: string): Difficulty {
  const lower = value.toLowerCase()
  return lower === 'easy' || lower === 'hard' ? lower : 'medium'
}

export function toRecipe(dto: RecipeDto): Recipe {
  return {
    id: dto.id,
    name: dto.name,
    image: dto.image ?? null,
    cuisine: dto.cuisine || 'Інше',
    difficulty: toDifficulty(dto.difficulty ?? ''),
    prepTime: dto.prepTimeMinutes ?? 0,
    cookTime: dto.cookTimeMinutes ?? 0,
    servings: dto.servings ?? 1,
    calories: dto.caloriesPerServing ?? 0,
    rating: dto.rating ?? 0,
    reviewCount: dto.reviewCount ?? 0,
    tags: dto.tags ?? [],
    mealTypes: dto.mealType ?? [],
    ingredients: dto.ingredients ?? [],
    instructions: dto.instructions ?? [],
  }
}

export function toCreateRecipeDto(data: NewRecipe): CreateRecipeDto {
  const difficulty = data.difficulty.charAt(0).toUpperCase() + data.difficulty.slice(1)
  return {
    name: data.name,
    cuisine: data.cuisine,
    difficulty,
    prepTimeMinutes: data.prepTime,
    servings: data.servings,
    ingredients: data.ingredients,
    instructions: data.instructions,
  }
}
