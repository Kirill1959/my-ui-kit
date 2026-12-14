# UI Kit

Набор переиспользуемых компонентов на React + TypeScript + CSS Modules.

## Стек

- React
- TypeScript
- Vite
- CSS Modules

## Запуск

```bash
npm install
npm run dev
```

После запуска открой адрес из терминала (по умолчанию `http://127.0.0.1:5173/`).

## Компоненты

- **Button**: варианты `primary`, `secondary`, `outline`, `gradient`; размеры `sm`, `md`, `lg`; `pill` для круглых краёв; состояния hover / focus / disabled
- **Input**: поле ввода с подписью (`label`) и сообщением об ошибке (`error`), доступность (`aria-invalid`, `aria-describedby`)
- **Badge**: маленькая метка, варианты `neutral`, `primary`, `success`, `danger`
- **Chip**: выбираемый тег (`selected`, `onClick`) — для интересов и фильтров
- **Rating**: звёзды, дробные значения (`3.5`), счётчик оценок `count`; с `onChange` становится кликабельным
- **Pagination**: `page`, `total`, `onChange`, троеточия считаются автоматически
- **Card**: карточка с картинкой, заголовком, содержимым и `footer`; `direction`: `vertical` или `horizontal`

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
  styles/
    tokens.css    # цвета, радиусы (CSS-переменные)
    global.css    # общие стили страницы
  App.tsx         # демо-страница со всеми компонентами
  main.tsx
```

## Как добавить новый компонент

1. Создать папку `src/components/ИмяКомпонента/`
2. Добавить `ИмяКомпонента.tsx`, `ИмяКомпонента.module.css` и `index.ts`
3. Показать компонент в `App.tsx`