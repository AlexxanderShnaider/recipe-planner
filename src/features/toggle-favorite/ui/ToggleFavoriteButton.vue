<script setup lang="ts">
import Button from 'primevue/button'
import { computed } from 'vue'
import { useFavoritesStore } from '../model/favorites.store'

const props = defineProps<{
  recipeId: number
}>()

const favorites = useFavoritesStore()
const active = computed(() => favorites.isFavorite(props.recipeId))
</script>

<template>
  <Button
    :icon="active ? 'pi pi-heart-fill' : 'pi pi-heart'"
    :label="active ? 'В обраному' : 'В обране'"
    :severity="active ? 'danger' : 'secondary'"
    :aria-pressed="active"
    size="small"
    outlined
    @click="favorites.toggle(recipeId)"
  />
</template>
