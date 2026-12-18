import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { MEAL_TIMES, WEEK_DAYS, type MealPlanEntry, type NewMealPlanEntry, type WeekDay } from './types'

export const useMealPlanStore = defineStore(
  'meal-plan',
  () => {
    const entries = ref<MealPlanEntry[]>([])

    const entriesByDay = computed(() =>
      WEEK_DAYS.map((day) => ({
        day,
        entries: entries.value
          .filter((entry) => entry.day === day)
          .sort((a, b) => MEAL_TIMES.indexOf(a.meal) - MEAL_TIMES.indexOf(b.meal)),
      })),
    )

    const totalCount = computed(() => entries.value.length)

    function addEntry(data: NewMealPlanEntry): MealPlanEntry {
      const entry: MealPlanEntry = { ...data, id: crypto.randomUUID() }
      entries.value.push(entry)
      return entry
    }

    function updateEntry(id: string, changes: Partial<Pick<MealPlanEntry, 'servings' | 'day'>>) {
      const entry = entries.value.find((item) => item.id === id)
      if (entry) Object.assign(entry, changes)
    }

    function removeEntry(id: string) {
      entries.value = entries.value.filter((item) => item.id !== id)
    }

    function clearDay(day: WeekDay) {
      entries.value = entries.value.filter((item) => item.day !== day)
    }

    return { entries, entriesByDay, totalCount, addEntry, updateEntry, removeEntry, clearDay }
  },
  { persist: true },
)
