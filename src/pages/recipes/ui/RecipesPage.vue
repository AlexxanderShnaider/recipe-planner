<script setup lang="ts">
import Button from 'primevue/button'
import { computed } from 'vue'
import { useRecipes } from '@/entities/recipe'
import { TagFilter } from '@/features/filter-recipes'
import { SearchRecipes } from '@/features/search-recipes'
import { SortRecipes } from '@/features/sort-recipes'
import { PAGE_SIZE } from '@/shared/config'
import { AppPageHeader, AppPagination, AppStateBlock } from '@/shared/ui'
import { RecipeList } from '@/widgets/recipe-list'
import { useCatalogQuery } from '../model/useCatalogQuery'

// Ім'я потрібне для <KeepAlive include="RecipesPage"> в App.vue
defineOptions({ name: 'RecipesPage' })

const { q, tag, sort, page, params, setQuery, setTag, setSort, setPage, reset } = useCatalogQuery()
const { data, status, error, retry } = useRecipes(() => params.value)

const recipes = computed(() => data.value?.items ?? [])
const totalPages = computed(() => Math.max(1, Math.ceil((data.value?.total ?? 0) / PAGE_SIZE)))
const hasFilters = computed(() => Boolean(q.value || tag.value))
</script>

<template>
  <section class="recipes-page">
    <AppPageHeader
      title="Рецепти"
      :subtitle="data ? `Знайдено рецептів: ${data.total}` : 'Каталог рецептів DummyJSON'"
    />

    <div class="recipes-page__toolbar">
      <SearchRecipes :model-value="q" @update:model-value="setQuery" />
      <TagFilter :model-value="tag" @update:model-value="setTag" />
      <SortRecipes :model-value="sort" @update:model-value="setSort" />
      <Button
        v-if="hasFilters"
        label="Скинути"
        icon="pi pi-times"
        severity="secondary"
        text
        @click="reset"
      />
    </div>

    <AppStateBlock v-if="status === 'loading'" status="loading" message="Завантаження рецептів…" />
    <AppStateBlock v-else-if="status === 'error'" status="error" :message="error" @retry="retry" />
    <AppStateBlock
      v-else-if="recipes.length === 0"
      status="empty"
      message="За вашим запитом рецептів не знайдено"
    >
      <Button v-if="hasFilters" label="Скинути фільтри" text @click="reset" />
    </AppStateBlock>

    <template v-else>
      <RecipeList :recipes="recipes" />
      <AppPagination :page="page" :total-pages="totalPages" @update:page="setPage" />
    </template>
  </section>
</template>

<style scoped lang="scss">
.recipes-page {
  display: flex;
  flex-direction: column;
  gap: 18px;

  &__toolbar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px;
  }
}
</style>
