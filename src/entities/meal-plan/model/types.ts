export type WeekDay = 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun'
export type MealTime = 'breakfast' | 'lunch' | 'dinner'

export interface MealPlanEntry {
  id: string
  recipeId: number
  recipeName: string
  local?: boolean
  day: WeekDay
  meal: MealTime
  servings: number
}

export type NewMealPlanEntry = Omit<MealPlanEntry, 'id'>

export const WEEK_DAYS: WeekDay[] = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun']
export const MEAL_TIMES: MealTime[] = ['breakfast', 'lunch', 'dinner']

export const WEEK_DAY_LABELS: Record<WeekDay, string> = {
  mon: 'Понеділок',
  tue: 'Вівторок',
  wed: 'Середа',
  thu: 'Четвер',
  fri: 'П’ятниця',
  sat: 'Субота',
  sun: 'Неділя',
}

export const MEAL_TIME_LABELS: Record<MealTime, string> = {
  breakfast: 'Сніданок',
  lunch: 'Обід',
  dinner: 'Вечеря',
}
