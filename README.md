# UI Kit

Набор переиспользуемых компонентов на **React + TypeScript + Vite + CSS Modules**
и «обвязка» для типового учебного проекта: роутинг, стор, запросы к API, карта.
Все цвета, скругления и тени берутся из общих переменных (`src/styles/tokens.css`),
поэтому внешний вид всего кита можно поменять в одном месте.

## Стек

- React 19, TypeScript, Vite, CSS Modules
- react-router-dom — роутинг
- Яндекс Карты JS API v3 — карта

## Запуск

Нужны только [Node.js](https://nodejs.org) (версия LTS) и [Git](https://git-scm.com).
Остальные зависимости установятся командой `npm install`.

```bash
git clone https://github.com/Kirill1959/my-ui-kit.git
cd my-ui-kit
npm install
npm run dev
```

После запуска открой адрес из терминала (по умолчанию `http://127.0.0.1:5173/`).

> **Windows + PowerShell:** если `npm` не запускается, используй `npm.cmd`
> (`npm.cmd install`, `npm.cmd run dev`).

| Команда | Что делает |
| --- | --- |
| `npm run dev` | запуск в режиме разработки |
| `npm run build` | проверка типов и сборка в папку `dist` |
| `npm run lint` | проверка кода линтером |
| `npm run preview` | предпросмотр собранной версии |

## Страницы демо

| Адрес | Что показывает |
| --- | --- |
| `/` | компоненты: Button, Input, Form, Pagination, Modal |
| `/posts` | список из API с пагинацией (`/posts?page=2`) |
| `/posts/:id` | страница одного элемента (параметр маршрута) |
| `/map` | Яндекс Карта: выбор места меняет широту и долготу |
| любой другой | страница 404 |

## Компоненты

| Компонент | Что делает | Основные пропсы |
| --- | --- | --- |
| **Button** | Кнопка | `variant`: `primary`, `secondary`, `outline`, `gradient`; `size`: `sm`, `md`, `lg`; `pill` |
| **Input** | Поле ввода с подписью и ошибкой | `label`, `error` |
| **Form** | Форма: сама делает `preventDefault` и отдаёт значения полей | `onSubmit(values)` — объект `{ name: value }` по атрибутам `name` |
| **Modal** | Модальное окно (нативный `<dialog>`), закрывается по Esc, фону и крестику | `open`, `onClose`, `title`, `footer` |
| **Pagination** | Переключатель страниц: стрелки и номера всех страниц | `page`, `total`, `onChange` |
| **YandexMap** | Яндекс Карта с маркерами | `lat`, `lon`, `zoom`, `markers`, `size`: `sm`, `md`, `lg` |

Все компоненты поддерживают hover, фокус с клавиатуры (`:focus-visible`) и `disabled`,
а также принимают обычные HTML-атрибуты и `className`.

### Форма (Input + Button)

```tsx
<Form onSubmit={(values) => console.log(values)}>
  <Input label="Имя" name="name" required />
  <Input label="Email" name="email" type="email" required />
  <Button type="submit">Отправить</Button>
</Form>
```

У каждого `Input` должен быть атрибут `name` — по нему значения попадают в `values`.

### Модальное окно

```tsx
const [open, setOpen] = useState(false);

<Button onClick={() => setOpen(true)}>Открыть</Button>
<Modal open={open} onClose={() => setOpen(false)} title="Заголовок"
       footer={<Button onClick={() => setOpen(false)}>Ок</Button>}>
  Текст окна
</Modal>
```

## Роутинг (react-router-dom)

`BrowserRouter` подключён в `src/main.tsx`, маршруты описаны в `src/App.tsx`:

```tsx
<Routes>
  <Route element={<Layout />}>              {/* общая шапка + <Outlet /> */}
    <Route index element={<HomePage />} />
    <Route path="posts/:id" element={<PostDetailsPage />} />
    <Route path="*" element={<NotFoundPage />} />
  </Route>
</Routes>
```

- переход по ссылке: `<NavLink to="/posts">` (подсвечивает активную ссылку)
- переход из кода: `const navigate = useNavigate(); navigate('/posts/5')`
- параметр из адреса: `const { id } = useParams()`
- query-параметры (`?page=2`): `const [params, setParams] = useSearchParams()`

## Запросы к API

Хук `src/hooks/useFetch.ts` делает GET-запрос в `useEffect` и отменяет его при смене адреса:

```tsx
const { data, loading, error } = useFetch<Post[]>(`${API_URL}/posts?_page=${page}&_limit=6`);
```

На экзамене достаточно поменять `API_URL` и тип данных в `src/api/posts.ts`.

## Карта (Яндекс Карты JS API v3)

1. Открой [Кабинет разработчика](https://developer.tech.yandex.ru/) и войди в аккаунт Яндекса.
2. Выбери сервис «JavaScript API и HTTP Геокодер» и заполни короткую анкету (цель — учебный проект).
   Ключ создаётся автоматически после подключения сервиса.
3. Дождись активации ключа (иногда она мгновенная, иногда занимает время — срок придёт на почту).
4. Создай файл `.env.local` в корне проекта (он не попадает в git):
   ```
   VITE_YANDEX_MAPS_KEY=твой_ключ
   ```
5. Перезапусти `npm run dev` (после правки `.env.local` это обязательно).

Необязательно: в настройках ключа можно ограничить домены (поле «Ограничение по HTTP Referer»).
Домены пишутся без протокола и порта, по одному в строке, например `localhost`.
Ограничения вступают в силу через 15 минут. Для учебного проекта это делать не нужно.

```tsx
<YandexMap lat={55.7535} lon={37.6212} zoom={14}
           markers={[{ id: 1, lat: 55.7535, lon: 37.6212, label: 'Красная площадь' }]} />
```

Как это работает (`src/components/YandexMap`): в `useEffect` скрипт API добавляется в DOM,
после `await ymaps3.ready` создаётся `new YMap(контейнер, { location: { center, zoom } })`,
добавляются слои и маркеры. При уходе со страницы карта уничтожается (`destroy`).

> В API v3 координаты передаются как **[долгота, широта]**. Компонент принимает
> `lat` и `lon` отдельно и сам переставляет их в нужный порядок.

## Токены (`src/styles/tokens.css`)

- цвета: `--color-primary`, `--color-secondary`, `--color-text`, `--color-text-muted`,
  `--color-border`, `--color-error`, `--color-success`, `--color-surface`, `--color-bg`
- градиент: `--gradient-accent`
- скругления: `--radius`, `--radius-lg`, `--radius-full`
- тень и фокус: `--shadow-card`, `--focus-ring`

## Структура проекта

```
src/
  api/            # адрес API и типы данных
  components/     # компоненты кита (Button, Input, Form, Pagination, Modal, YandexMap)
    index.ts      # общий экспорт
  hooks/          # useFetch
  layout/         # общая шапка с навигацией
  pages/          # страницы демо
  styles/         # tokens.css, global.css
  types/          # типы для ymaps3 и env
  App.tsx         # маршруты
  main.tsx
```

## Как использовать кит в другом проекте

1. Создай проект: `npm create vite@latest my-app -- --template react-ts`
2. Скопируй в `src/` папки `components` и `styles` (и при необходимости `hooks`, `types`).
3. Установи роутер: `npm install react-router-dom`
4. В `main.tsx` подключи стили:
   ```tsx
   import './styles/tokens.css'
   import './styles/global.css'
   ```
5. Импортируй компоненты: `import { Button, Modal } from './components'`

## Как добавить новый компонент

1. Создать папку `src/components/ИмяКомпонента/`
2. Добавить `ИмяКомпонента.tsx`, `ИмяКомпонента.module.css` и `index.ts`
3. Экспортировать компонент в `src/components/index.ts`
4. Показать компонент на странице `src/pages/HomePage.tsx`

## Планы

- Checkbox / Switch
- Select
- Tabs
- Badge, Chip, Rating, Card
