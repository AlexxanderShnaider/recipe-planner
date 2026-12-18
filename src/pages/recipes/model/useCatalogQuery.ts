import { computed, ref, watch } from 'vue'
import { useRoute, useRouter, type LocationQuery } from 'vue-router'
import { RECIPE_SORTS, type RecipeListParams, type RecipeSort } from '@/entities/recipe'
import { PAGE_SIZE } from '@/shared/config'

function readString(value: unknown): string {
  return typeof value === 'string' ? value : ''
}

export function useCatalogQuery() {
  const route = useRoute()
  const router = useRouter()

  // Каталог тримається в KeepAlive. Коли відкрита інша сторінка, її query не повинен
  // змінювати фільтри каталогу, тому запам'ятовуємо query лише цієї сторінки
  const query = ref<LocationQuery>(route.query)
  watch(
    () => route.query,
    (value) => {
      if (route.name === 'recipes') query.value = value
    },
  )

  const q = computed(() => readString(query.value.q))
  const tag = computed(() => readString(query.value.tag))
  const sort = computed<RecipeSort>(() => {
    const value = readString(query.value.sort) as RecipeSort
    return RECIPE_SORTS.includes(value) ? value : 'rating-desc'
  })
  const page = computed(() => Math.max(1, Number(readString(query.value.page)) || 1))

  const params = computed<RecipeListParams>(() => ({
    q: q.value,
    tag: tag.value,
    sort: sort.value,
    page: page.value,
    limit: PAGE_SIZE,
  }))

  function update(name: 'q' | 'tag' | 'sort' | 'page', value: string) {
    const next: LocationQuery = { ...route.query, [name]: value }
    if (name !== 'page') delete next.page
    for (const key of Object.keys(next)) {
      if (!next[key]) delete next[key]
    }
    router.push({ name: 'recipes', query: next })
  }

  return {
    q,
    tag,
    sort,
    page,
    params,
    setQuery: (value: string) => update('q', value),
    setTag: (value: string) => update('tag', value),
    setSort: (value: RecipeSort) => update('sort', value === 'rating-desc' ? '' : value),
    setPage: (value: number) => update('page', value > 1 ? String(value) : ''),
    reset: () => router.push({ name: 'recipes' }),
  }
}
