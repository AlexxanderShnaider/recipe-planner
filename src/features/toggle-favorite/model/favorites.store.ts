import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

export const useFavoritesStore = defineStore(
  'favorites',
  () => {
    const ids = ref<number[]>([])

    const count = computed(() => ids.value.length)

    function isFavorite(id: number): boolean {
      return ids.value.includes(id)
    }

    function toggle(id: number) {
      ids.value = isFavorite(id) ? ids.value.filter((item) => item !== id) : [...ids.value, id]
    }

    return { ids, count, isFavorite, toggle }
  },
  { persist: true },
)
