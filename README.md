# UI Kit

Набор переиспользуемых компонентов на **React + TypeScript + Vite + CSS Modules**.
Все цвета, скругления и тени берутся из общих переменных (`src/styles/tokens.css`),
поэтому внешний вид всего кита можно поменять в одном месте.

## Стек

- React 19
- TypeScript
- Vite
- CSS Modules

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
Там демо-страница со всеми компонентами.

> **Windows + PowerShell:** если `npm` не запускается, используй `npm.cmd`
> (`npm.cmd install`, `npm.cmd run dev`).

### Другие команды

| Команда | Что делает |
| --- | --- |
| `npm run dev` | запуск в режиме разработки |
| `npm run build` | проверка типов и сборка в папку `dist` |
| `npm run lint` | проверка кода линтером |
| `npm run preview` | предпросмотр собранной версии |

## Компоненты

| Компонент | Что делает | Основные пропсы |
| --- | --- | --- |
| **Button** | Кнопка | `variant`: `primary`, `secondary`, `outline`, `gradient`; `size`: `sm`, `md`, `lg`; `pill` |
| **Input** | Поле ввода с подписью и ошибкой | `label`, `error` |
| **Badge** | Маленькая метка | `variant`: `neutral`, `primary`, `success`, `danger` |
| **Chip** | Выбираемый тег для фильтров и интересов | `selected`, `onClick` |
| **Rating** | Звёзды рейтинга, в том числе дробные (`3.5`) | `value`, `max`, `count`, `onChange` |
| **Pagination** | Переключатель страниц, многоточия считаются сами | `page`, `total`, `onChange`, `siblingCount`, `boundaryCount` |
| **Card** | Карточка с картинкой, заголовком, содержимым и нижней частью | `title`, `image`, `imageAlt`, `direction`: `vertical` / `horizontal`, `footer` |

Все компоненты поддерживают hover, фокус с клавиатурой (`:focus-visible`) и `disabled`,
а также принимают обычные HTML-атрибуты и `className`.

### Пример

```tsx
import { useState } from 'react';
import { Button, Card, Chip, Rating, Pagination } from './components';

export function Example() {
  const [page, setPage] = useState(1);
  const [active, setActive] = useState(false);

  return (
    <>
      <Chip selected={active} onClick={() => setActive(!active)}>Кофе</Chip>

      <Card
        title="Кофейня «Зерно»"
        image="/photo.jpg"
        imageAlt="Кофейня"
        footer={<Button variant="outline" size="sm" pill>Подробнее</Button>}
      >
        <Rating value={4.5} count={23} />
      </Card>

      <Pagination page={page} total={27} onChange={setPage} />
    </>
  );
}
```

## Токены (`src/styles/tokens.css`)

Основные CSS-переменные:

- цвета: `--color-primary`, `--color-secondary`, `--color-text`, `--color-text-muted`,
  `--color-border`, `--color-error`, `--color-success`, `--color-surface`, `--color-bg`
- градиент: `--gradient-accent`
- скругления: `--radius`, `--radius-lg`, `--radius-full`
- тень и фокус: `--shadow-card`, `--focus-ring`

Чтобы сменить тему, достаточно поправить значения в этом файле.

## Структура проекта

```
src/
  components/
    Badge/
    Button/
    Card/
    Chip/
    Input/
    Pagination/
    Rating/
    index.ts        # общий экспорт всех компонентов
  styles/
    tokens.css      # цвета, радиусы, тени (CSS-переменные)
    global.css      # общие стили страницы
  App.tsx           # демо-страница со всеми компонентами
  main.tsx
```

## Как использовать кит в другом проекте

1. Создай проект: `npm create vite@latest my-app -- --template react-ts`
2. Скопируй папки `src/components` и `src/styles` в `src/` нового проекта.
3. В `main.tsx` подключи стили:
   ```tsx
   import './styles/tokens.css'
   import './styles/global.css'
   ```
4. Импортируй компоненты: `import { Button, Card } from './components'`

CSS Modules работают в Vite из коробки, дополнительные пакеты не нужны.

## Как добавить новый компонент

1. Создать папку `src/components/ИмяКомпонента/`
2. Добавить `ИмяКомпонента.tsx`, `ИмяКомпонента.module.css` и `index.ts`
3. Экспортировать компонент в `src/components/index.ts`
4. Показать компонент в `App.tsx`

## Планы

- Checkbox / Switch
- Select
- Modal
- Tabs
- SearchInput
