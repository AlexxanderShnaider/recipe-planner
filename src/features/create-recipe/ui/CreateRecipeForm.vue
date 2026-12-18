<script setup lang="ts">
import Button from 'primevue/button'
import InputNumber from 'primevue/inputnumber'
import InputText from 'primevue/inputtext'
import Message from 'primevue/message'
import Select from 'primevue/select'
import Textarea from 'primevue/textarea'
import { useToast } from 'primevue/usetoast'
import { computed, reactive, ref } from 'vue'
import { DIFFICULTY_LABELS, type Difficulty } from '@/entities/recipe'
import { AppFormField } from '@/shared/ui'
import { useCreateRecipe } from '../model/useCreateRecipe'

const { create, retry, isPending, error } = useCreateRecipe()
const toast = useToast()

const initialForm = () => ({
  name: '',
  cuisine: '',
  difficulty: 'easy' as Difficulty,
  prepTime: 30 as number | null,
  servings: 2 as number | null,
  ingredients: '',
  instructions: '',
})
const form = reactive(initialForm())
const submitted = ref(false)

const difficultyOptions = (Object.keys(DIFFICULTY_LABELS) as Difficulty[]).map((value) => ({
  label: DIFFICULTY_LABELS[value],
  value,
}))

const toLines = (text: string) =>
  text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)

const errors = computed(() => ({
  name:
    form.name.trim().length >= 3 && form.name.trim().length <= 60
      ? ''
      : 'Назва — від 3 до 60 символів',
  cuisine: form.cuisine.trim() ? '' : 'Вкажіть кухню',
  prepTime:
    form.prepTime !== null && form.prepTime >= 1 && form.prepTime <= 600
      ? ''
      : 'Час — від 1 до 600 хв',
  servings:
    form.servings !== null && form.servings >= 1 && form.servings <= 20
      ? ''
      : 'Порції — від 1 до 20',
  ingredients: toLines(form.ingredients).length >= 2 ? '' : 'Щонайменше 2 інгредієнти',
  instructions: toLines(form.instructions).length >= 1 ? '' : 'Опишіть хоча б один крок',
}))
const isValid = computed(() => Object.values(errors.value).every((message) => !message))

const fieldError = (name: keyof typeof errors.value) => (submitted.value ? errors.value[name] : '')

async function onSubmit() {
  submitted.value = true
  if (!isValid.value || form.prepTime === null || form.servings === null) return

  const recipe = await create({
    name: form.name.trim(),
    cuisine: form.cuisine.trim(),
    difficulty: form.difficulty,
    prepTime: form.prepTime,
    servings: form.servings,
    ingredients: toLines(form.ingredients),
    instructions: toLines(form.instructions),
  })
  if (recipe) onCreated(recipe.name)
}

async function onRetry() {
  const recipe = await retry()
  if (recipe) onCreated(recipe.name)
}

function onCreated(name: string) {
  toast.add({ severity: 'success', summary: 'Рецепт створено', detail: name, life: 3000 })
  Object.assign(form, initialForm())
  submitted.value = false
}
</script>

<template>
  <form class="recipe-form" novalidate @submit.prevent="onSubmit">
    <div class="recipe-form__row">
      <AppFormField label="Назва" input-id="recipe-name" :error="fieldError('name')">
        <InputText id="recipe-name" v-model="form.name" :invalid="!!fieldError('name')" />
      </AppFormField>
      <AppFormField label="Кухня" input-id="recipe-cuisine" :error="fieldError('cuisine')">
        <InputText
          id="recipe-cuisine"
          v-model="form.cuisine"
          placeholder="Напр.: Italian"
          :invalid="!!fieldError('cuisine')"
        />
      </AppFormField>
    </div>

    <div class="recipe-form__row recipe-form__row--three">
      <AppFormField label="Складність" input-id="recipe-difficulty">
        <Select
          v-model="form.difficulty"
          input-id="recipe-difficulty"
          :options="difficultyOptions"
          option-label="label"
          option-value="value"
        />
      </AppFormField>
      <AppFormField label="Час, хв" input-id="recipe-time" :error="fieldError('prepTime')">
        <InputNumber v-model="form.prepTime" input-id="recipe-time" :invalid="!!fieldError('prepTime')" />
      </AppFormField>
      <AppFormField label="Порції" input-id="recipe-servings" :error="fieldError('servings')">
        <InputNumber
          v-model="form.servings"
          input-id="recipe-servings"
          :invalid="!!fieldError('servings')"
        />
      </AppFormField>
    </div>

    <AppFormField
      label="Інгредієнти (кожен з нового рядка)"
      input-id="recipe-ingredients"
      :error="fieldError('ingredients')"
    >
      <Textarea
        id="recipe-ingredients"
        v-model="form.ingredients"
        rows="4"
        :invalid="!!fieldError('ingredients')"
      />
    </AppFormField>

    <AppFormField
      label="Кроки приготування (кожен з нового рядка)"
      input-id="recipe-instructions"
      :error="fieldError('instructions')"
    >
      <Textarea
        id="recipe-instructions"
        v-model="form.instructions"
        rows="4"
        :invalid="!!fieldError('instructions')"
      />
    </AppFormField>

    <Message v-if="error" severity="error" class="recipe-form__error">
      Не вдалося створити рецепт: {{ error }}
      <Button
        label="Спробувати ще раз"
        size="small"
        severity="danger"
        text
        :loading="isPending"
        @click="onRetry"
      />
    </Message>

    <Button
      type="submit"
      class="recipe-form__submit"
      :label="isPending ? 'Збереження…' : 'Створити рецепт'"
      icon="pi pi-plus"
      :loading="isPending"
      :disabled="isPending"
    />
  </form>
</template>

<style scoped lang="scss">
.recipe-form {
  display: flex;
  flex-direction: column;
  gap: 14px;

  &__row {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;

    &--three {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }

    @media (max-width: 640px) {
      &,
      &--three {
        grid-template-columns: 1fr;
      }
    }
  }

  &__submit {
    align-self: flex-start;
  }
}
</style>
