<script setup lang="ts">
import { AppStateBlock } from '@/shared/ui'
</script>

<template>
  <AppStateBlock status="empty" message="404 — такої сторінки не існує">
    <RouterLink :to="{ name: 'recipes' }">До каталогу рецептів →</RouterLink>
  </AppStateBlock>
</template>
