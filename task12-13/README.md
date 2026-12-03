# Zen-Money на Next.js

## Запуск локально
1. `npx create-next-app@latest zen-money-next` — App Router, JavaScript, import alias `@/*` (по умолчанию «Yes»).
2. `cd zen-money-next && npm install better-sqlite3`
3. Скопируйте из архива с заменой: `app/`, `components/`, `hooks/`, `lib/`, `next.config.mjs`, `zen-money.db`.
4. `npm run dev` → http://localhost:3000

Деплой на Vercel — см. `DEPLOY.md`. Теория (CSR/SSR/SSG, API routes vs Express, MVC/DI) — см. `EXPLANATION.md`.

## Структура (MVC + DI)
```
app/
  page.js, add/page.js, edit/[id]/page.js   View (страницы, файловый роутинг)
  api/**/route.js                           маршрутизация → контроллер
components/                                 View (React-компоненты), ApiProvider (DI на клиенте)
hooks/useTransactions.js                    клиентский контроллер
lib/controllers/                            Controller (сервер)
lib/models/                                 Model
lib/db/                                     адаптер БД (SqliteDatabase) + схема
lib/container.js                            composition root — единственное место сборки зависимостей
lib/validators.js, errors.js, http.js       вспомогательное
```