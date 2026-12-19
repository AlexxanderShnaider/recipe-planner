<script setup lang="ts">
import Button from 'primevue/button'
import InputNumber from 'primevue/inputnumber'
import Select from 'primevue/select'
import { useToast } from 'primevue/usetoast'
import { computed, reactive, ref } from 'vue'
import {
  MEAL_TIMES,
  MEAL_TIME_LABELS,
  WEEK_DAYS,
  WEEK_DAY_LABELS,
  useMealPlanStore,
  type MealTime,
  type WeekDay,
} from '@/entities/meal-plan'
import { AppFormField } from '@/shared/ui'

const props = defineProps<{
  recipeId: number
  recipeName: string
  defaultServings: number
  local?: boolean
}>()

const emit = defineEmits<{
  added: []
}>()

const mealPlan = useMealPlanStore()
const toast = useToast()

const form = reactive<{ day: WeekDay | null; meal: MealTime | null; servings: number | null }>({
  day: null,
  meal: null,
  servings: props.defaultServings,
})
const submitted = ref(false)

const dayOptions = WEEK_DAYS.map((value) => ({ label: WEEK_DAY_LABELS[value], value }))
const mealOptions = MEAL_TIMES.map((value) => ({ label: MEAL_TIME_LABELS[value], value }))

const errors = computed(() => ({
  day: form.day ? '' : 'Оберіть день',
  meal: form.meal ? '' : 'Оберіть прийом їжі',
  servings:
    form.servings !== null && form.servings >= 1 && form.servings <= 20
      ? ''
      : 'Кількість порцій — від 1 до 20',
}))
const isValid = computed(() => Object.values(errors.value).every((message) => !message))

function onSubmit() {
  submitted.value = true
  if (!isValid.value || !form.day || !form.meal || form.servings === null) return

  mealPlan.addEntry({
    recipeId: props.recipeId,
    recipeName: props.recipeName,
    local: props.local,
    day: form.day,
    meal: form.meal,
    servings: form.servings,
  })
  toast.add({
    severity: 'success',
    summary: 'Додано в план',
    detail: `${WEEK_DAY_LABELS[form.day]}, ${MEAL_TIME_LABELS[form.meal].toLowerCase()}`,
    life: 3000,
  })
  form.day = null
  form.meal = null
  submitted.value = false
  emit('added')
}
</script>

<template>
  <form class="plan-form" novalidate @submit.prevent="onSubmit">
    <h2 class="plan-form__title">Додати в план харчування</h2>

    <div class="plan-form__row">
      <AppFormField label="День" input-id="plan-day" :error="submitted ? errors.day : ''">
        <Select
          v-model="form.day"
          input-id="plan-day"
          :options="dayOptions"
          option-label="label"
          option-value="value"
          placeholder="Оберіть день"
          :invalid="submitted && !!errors.day"
        />
      </AppFormField>

      <AppFormField label="Прийом їжі" input-id="plan-meal" :error="submitted ? errors.meal : ''">
        <Select
          v-model="form.meal"
          input-id="plan-meal"
          :options="mealOptions"
          option-label="label"
          option-value="value"
          placeholder="Оберіть"
          :invalid="submitted && !!errors.meal"
        />
      </AppFormField>

      <AppFormField
        label="Порції"
        input-id="plan-servings"
        :error="submitted ? errors.servings : ''"
      >
        <InputNumber
          v-model="form.servings"
          input-id="plan-servings"
          :min="0"
          :max="99"
          show-buttons
          :invalid="submitted && !!errors.servings"
        />
      </AppFormField>
    </div>

    <Button type="submit" label="Додати в план" icon="pi pi-calendar-plus" class="plan-form__submit" />
  </form>
</template>

<style scoped lang="scss">
.plan-form {
  display: flex;
  flex-direction: column;
  gap: 14px;

  &__title {
    margin: 0;
    font-size: 1.2rem;
  }

  &__row {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 12px;

    @media (max-width: 640px) {
      grid-template-columns: 1fr;
    }
  }

  &__submit {
    align-self: flex-start;
  }
}
</style>
