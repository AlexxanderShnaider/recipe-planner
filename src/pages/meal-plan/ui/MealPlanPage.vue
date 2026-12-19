<script setup lang="ts">
import Button from 'primevue/button'
import InputNumber from 'primevue/inputnumber'
import Select from 'primevue/select'
import { computed } from 'vue'
import {
  MEAL_TIME_LABELS,
  WEEK_DAYS,
  WEEK_DAY_LABELS,
  useMealPlanStore,
  type WeekDay,
} from '@/entities/meal-plan'
import { AppPageHeader, AppStateBlock } from '@/shared/ui'

const mealPlan = useMealPlanStore()

const filledDays = computed(() => mealPlan.entriesByDay.filter((day) => day.entries.length > 0))
const dayOptions = WEEK_DAYS.map((value) => ({ label: WEEK_DAY_LABELS[value], value }))

function changeServings(id: string, value: number | null) {
  if (value !== null && value >= 1 && value <= 20) mealPlan.updateEntry(id, { servings: value })
}

function changeDay(id: string, day: WeekDay) {
  mealPlan.updateEntry(id, { day })
}
</script>

<template>
  <section class="meal-plan">
    <AppPageHeader
      title="План харчування"
      :subtitle="`Заплановано страв: ${mealPlan.totalCount}`"
    />

    <AppStateBlock v-if="mealPlan.totalCount === 0" status="empty" message="План поки порожній">
      <RouterLink :to="{ name: 'recipes' }">Оберіть рецепт у каталозі →</RouterLink>
    </AppStateBlock>

    <div v-for="{ day, entries } in filledDays" :key="day" class="meal-plan__day card">
      <div class="meal-plan__day-header">
        <h2 class="meal-plan__day-title">{{ WEEK_DAY_LABELS[day] }}</h2>
        <Button label="Очистити день" severity="danger" text size="small" @click="mealPlan.clearDay(day)" />
      </div>

      <ul class="meal-plan__list">
        <li v-for="entry in entries" :key="entry.id" class="meal-plan__entry">
          <span class="meal-plan__meal">{{ MEAL_TIME_LABELS[entry.meal] }}</span>
          <RouterLink
            class="meal-plan__recipe"
            :to="{ name: entry.local ? 'my-recipe-details' : 'recipe-details', params: { id: entry.recipeId } }"
          >
            {{ entry.recipeName }}
          </RouterLink>
          <Select
            :model-value="entry.day"
            :options="dayOptions"
            option-label="label"
            option-value="value"
            size="small"
            aria-label="Перенести на інший день"
            @update:model-value="changeDay(entry.id, $event)"
          />
          <InputNumber
            :model-value="entry.servings"
            :min="1"
            :max="20"
            show-buttons
            size="small"
            input-class="meal-plan__servings"
            aria-label="Кількість порцій"
            @update:model-value="changeServings(entry.id, $event)"
          />
          <Button
            icon="pi pi-trash"
            severity="danger"
            text
            rounded
            aria-label="Видалити з плану"
            @click="mealPlan.removeEntry(entry.id)"
          />
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped lang="scss">
.meal-plan {
  display: flex;
  flex-direction: column;
  gap: 16px;

  &__day-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 8px;
  }

  &__day-title {
    margin: 0;
    font-size: 1.15rem;
  }

  &__list {
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  &__entry {
    display: grid;
    grid-template-columns: 90px minmax(0, 1fr) 150px 120px auto;
    align-items: center;
    gap: 10px;

    @media (max-width: 720px) {
      grid-template-columns: 1fr 1fr;
    }
  }

  &__meal {
    color: var(--p-text-muted-color);
  }

  &__recipe {
    color: inherit;
    font-weight: 600;
    text-decoration: none;

    &:hover {
      color: var(--p-primary-color);
    }
  }

  :deep(.meal-plan__servings) {
    width: 3rem;
  }
}
</style>
