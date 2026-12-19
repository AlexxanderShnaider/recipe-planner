# Recipe Planner

Підсумковий проєкт блоку Vue.js (лабораторна робота №7), **Team 4 — Recipe Planner**.

Каталог рецептів з пошуком, фільтром за тегом, сортуванням і пагінацією, детальна сторінка рецепта, обране, план харчування на тиждень і створення власних рецептів.

**Deployed version:** https://alexxandershnaider.github.io/recipe-planner/

## Команда

| Учасник | Зона відповідальності |
|---|---|
| Шнайдер Михайло-Олександр (тимлід) | каркас проєкту, CI/CD, `shared`, `app`, `widgets/app-header`, обране (`features/toggle-favorite`, `pages/favorites`), розширення (lazy routes, Transition, KeepAlive, темна тема) |
| Шумейко Тетяна | `entities/recipe` (repository, DTO, mapper), пошук / фільтр / сортування, `widgets/recipe-list`, `pages/recipes`, `pages/recipe-details`, README |
| Шмакова Любов | `entities/meal-plan`, `features/add-to-meal-plan`, `pages/meal-plan`, `features/create-recipe` (mutation), `pages/my-recipes` |

## API

[DummyJSON — Recipes](https://dummyjson.com/docs/recipes), base URL `https://dummyjson.com`.
Пов'язані сутності: **рецепти ↔ теги**. Пошук, сортування та пагінація — на сервері; фільтр за тегом поєднується з пошуком і сортуванням на клієнті, бо API не вміє їх комбінувати. `POST /recipes/add` повертає створений рецепт, але не зберігає його на сервері.

## Стек

Vue 3.5 (Composition API, `<script setup lang="ts">`) · TypeScript strict · Vite · Vue Router · Pinia (setup stores) + pinia-plugin-persistedstate · PrimeVue 4 · SCSS + BEM · ESLint + oxlint · Husky · GitHub Actions

## Запуск

Потрібен Node.js 22.22 або новіший.

```bash
cp .env.example .env    # VITE_API_URL=https://dummyjson.com (необов'язково, це значення за замовчуванням)
npm install
npm run dev             # режим розробки
npm run lint            # oxlint + ESLint
npm run type-check      # vue-tsc --noEmit
npm run build           # перевірка типів + збірка
```

## Структура FSD

```
src/
├── app/        # main.ts, App.vue, router, провайдери (Pinia + persistence, PrimeVue), глобальні стилі
├── pages/      # recipes, recipe-details, favorites, meal-plan, my-recipes, not-found
├── widgets/    # app-header (навігація), recipe-list (сітка карток + кнопка «В обране»)
├── features/   # search-recipes, filter-recipes, sort-recipes, toggle-favorite,
│               # add-to-meal-plan, create-recipe, toggle-theme
├── entities/   # recipe (api: repository + DTO + mapper; model: типи, composables; ui: RecipeCard)
│               # meal-plan (типи, Pinia store плану харчування)
└── shared/     # api (HTTP-клієнт), lib (useAsyncData, useDebouncedRef), ui (базові компоненти), config
```

Правила: модуль імпортує лише з нижчих шарів, слайси одного шару не імпортують один одного, кожен слайс має публічний API `index.ts`, `shared` нічого не знає про рецепти.

Шлях даних: `DummyJSON → shared/api/httpClient → entities/recipe/api/recipeRepository (DTO → модель у recipe.mapper) → useRecipes / useRecipeDetails (shared/lib/useAsyncData) → сторінка → компоненти`.

## Server state і client state

| Дані | Де | Чому |
|---|---|---|
| Рецепти, теги | composables `useRecipes`, `useRecipeDetails`, `useRecipeTags` (через repository) | власник — сервер; стан запиту loading / error / data, retry, скасування застарілого запиту |
| Пошук, тег, сортування, сторінка | `route.query` | посиланням можна поділитися, працюють «Назад/Вперед» |
| Обране | Pinia `favorites` (лише id) | client-owned; рецепти не копіюються, сторінка «Обране» завантажує їх через repository |
| План харчування | Pinia `meal-plan` | client-owned CRUD |
| Мої рецепти | Pinia `my-recipes` | DummyJSON не зберігає створені рецепти |
| Тема | Pinia `theme` | UI state |

Усі client-owned stores зберігаються в localStorage через `pinia-plugin-persistedstate` (`{ persist: true }`).

## Реалізовані розширення

1. Lazy routes — `() => import(...)` для всіх сторінок.
2. Анімація переходів між сторінками — `<Transition>`.
3. `<KeepAlive>` — каталог зберігає стан при поверненні зі сторінки рецепта.
4. Темна тема з persistence.

## Git flow

GitHub Flow: `main` захищена (лише через PR, 1 approve, CI), задачі — в гілках `feature/*`, `chore/*`, `fix/*`, `docs/*`. Коміти — Conventional Commits. CI (`.github/workflows/ci.yml`): ESLint, `vue-tsc --noEmit`, build. Deploy на GitHub Pages — `.github/workflows/deploy.yml` після кожного merge у `main`.
