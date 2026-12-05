# Zen-Money на Next.js

## Запуск
1. `npx create-next-app@latest zen-money-next` — App Router, JavaScript, import alias `@/*`.
2. `npm install better-sqlite3`
3. Скопируйте с заменой `app/`, `components/`, `hooks/`, `lib/`, `jsconfig.json`, `next.config.mjs`, `zen-money.db`.
4. `npm run dev` → http://localhost:3000

## Структура (MVC + DI)
```
app/
  page.js                                   список операций + сводка
  add/page.js                               форма добавления
  edit/[id]/page.js                         форма редактирования
  transaction/[id]/page.js                  подробный просмотр (динамический роут)
  api/categories/route.js                   GET, POST
  api/transactions/route.js                 GET (фильтры из searchParams), POST
  api/transactions/[id]/route.js            GET, PUT, DELETE
components/                                 React-компоненты (View), ApiProvider (DI на клиенте)
hooks/useTransactions.js                    клиентский контроллер
lib/controllers/                            Controller (сервер)
lib/models/                                 Model
lib/db/                                     адаптер БД (SqliteDatabase) + схема
lib/container.js                            единственное место сборки зависимостей
lib/validators.js, errors.js, http.js       валидация, ошибки, обработка исключений
```

## CSR, SSR, SSG в этом проекте
CSR — браузер получает каркас страницы и сам запрашивает данные через `fetch('/api/...')`: так работают список операций (`app/page.js`) и страница просмотра (`transaction/[id]`). SSR — HTML собирается на сервере на каждый запрос; у меня так сделано не было, но можно было бы читать операции из базы прямо в серверном компоненте. SSG — страница собирается один раз при `next build` и отдаётся как готовый файл: к такому относится `app/add/page.js`, потому что не зависит от данных.

## API routes и Express
Оба принимают HTTP-запрос и возвращают ответ: в Express это `router.get('/', handler)`, в Next.js — экспортируемая функция `GET` в `route.js`; путь в Express задаётся кодом (`app.use('/categories', ...)`), а в Next.js — расположением файла. Главное отличие: Express-сервер был отдельным процессом на своём порту (3001) с CORS, а API routes — часть того же приложения, поэтому запросы идут на относительный `/api/...`, и всё деплоится как единое целое.

## SQLite на Vercel
На Vercel файловая система только для чтения, поэтому при запуске на Vercel база копируется из репозитория во временную папку (`/tmp`) и работает оттуда. Там запись работает, но данные живут только пока жив экземпляр функции и могут пропасть при новом деплое или «холодном старте».

Наблюдение на практике: _заполните после деплоя — сохраняются ли добавленные операции после обновления страницы, через несколько минут, после повторного деплоя._
