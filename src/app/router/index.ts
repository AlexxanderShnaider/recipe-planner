import { createRouter, createWebHashHistory } from 'vue-router'

// Hash history (/#/recipes) — на GitHub Pages пряме відкриття вкладених маршрутів не дає 404.
export const router = createRouter({
  history: createWebHashHistory(),
  linkActiveClass: 'active',
  routes: [
    { path: '/', redirect: { name: 'recipes' } },
    {
      path: '/recipes',
      name: 'recipes',
      component: () => import('@/pages/recipes'),
      meta: { title: 'Рецепти' },
    },
    {
      path: '/recipes/:id(\\d+)',
      name: 'recipe-details',
      component: () => import('@/pages/recipe-details'),
      props: (route) => ({ id: Number(route.params.id) }),
      meta: { title: 'Рецепт' },
    },
    {
      path: '/favorites',
      name: 'favorites',
      component: () => import('@/pages/favorites'),
      meta: { title: 'Обране' },
    },
    {
      path: '/meal-plan',
      name: 'meal-plan',
      component: () => import('@/pages/meal-plan'),
      meta: { title: 'План харчування' },
    },
    {
      path: '/my-recipes',
      name: 'my-recipes',
      component: () => import('@/pages/my-recipes'),
      meta: { title: 'Мої рецепти' },
    },
    {
      path: '/my-recipes/:id(\\d+)',
      name: 'my-recipe-details',
      component: () => import('@/pages/recipe-details'),
      props: (route) => ({ id: Number(route.params.id), local: true }),
      meta: { title: 'Мій рецепт' },
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('@/pages/not-found'),
      meta: { title: 'Сторінку не знайдено' },
    },
  ],
  scrollBehavior: (_to, _from, saved) => saved ?? { top: 0 },
})

router.afterEach((to) => {
  document.title = to.meta.title ? `${to.meta.title} · Recipe Planner` : 'Recipe Planner'
})
