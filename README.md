# Сайт колледжа МАБ

Многостраничный сайт на HTML, CSS и JavaScript (ES-модули), русский и казахский языки.

## Как запустить

Страницы используют ES-модули, поэтому их нельзя открывать двойным кликом (адрес `file://`).
Нужен локальный сервер — любой из вариантов:

1. **VS Code:** расширение *Live Server* → правый клик по `index.html` → *Open with Live Server*.
2. **Python:** запустить `start-server.bat` (Windows) или `./start-server.sh`, затем открыть http://localhost:8000.
3. **Node.js:** `npx serve .`

## Структура проекта

```
index.html, about.html, specialties.html,
applicants.html, students.html, news.html, contacts.html   — страницы (разметка и ключи перевода data-i18n)
css/
  base.css          — переменные темы, сброс, типографика
  layout.css        — шапка, меню, подвал, баннер, кнопка WhatsApp
  components.css    — кнопки, карточки, списки, форма
js/
  main.js           — точка входа: только собирает модули вместе
  config/           — настройки сайта, список страниц, контакты, соцсети
  data/             — данные: специальности, новости, иконки
    translations/   — тексты интерфейса: ru.js, kk.js, index.js
  services/         — логика без DOM: язык, поиск перевода, проверка формы
  ui/               — отображение и обработчики: шапка/подвал, списки, форма, меню, переключатель языка
  utils/            — помощники: работа с DOM и localStorage
  file-protocol-warning.js — подсказка, если сайт открыт без сервера
tools/check-project.js — проверка проекта (node tools/check-project.js)
img/                — изображения
```

## Слои приложения

| Слой | Папка | Отвечает за |
|------|-------|-------------|
| Данные | `data/`, `config/` | что показывать (списки, тексты, контакты) |
| Логика | `services/` | как это работает (язык, переводы, проверка формы) |
| Интерфейс | `ui/` | как это выглядит (создание элементов, события) |
| Сборка | `main.js` | в каком порядке всё запускается |

## Как расширять сайт

- **Новая специальность:** добавить объект в `js/data/specialties.js` и четыре ключа
  `specialty.<id>.name / qualification / description / subjects` в `ru.js` и `kk.js`.
- **Новая новость:** добавить объект в `js/data/news.js` и ключи `news.<id>.title` и `news.<id>.text`.
- **Новый язык:** создать файл в `js/data/translations/`, подключить в `index.js`, добавить код языка
  в `SUPPORTED_LANGUAGES` и подпись кнопки в `LANGUAGE_BUTTON_LABELS` (`js/config/site-config.js`).
- **Новая страница:** скопировать любой HTML-файл, изменить `data-page`, добавить страницу в `PAGES`
  (`site-config.js`) и ключ `nav.<id>` в переводы.
- **Контакты и соцсети:** менять только в `js/config/site-config.js`.

Перед сдачей: `node tools/check-project.js` проверит, что во всех языках одинаковые ключи,
все тексты переведены, а импорты модулей указывают на существующие файлы.
