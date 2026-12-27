# Fix My Mist: карточка в магазинах

## Общее

**Название:** Fix My Mist

**Кратко:** Исправления для браузерной игры Mist: бой не зависает, маршруты и связь не обрываются, до 10 страниц списка сразу.

**Описание:**

> Исправляет ошибки клиента браузерной игры Mist (mist-game.ru) и убирает лишние клики.
>
> Что исправлено
> • Картинка боя не зависает.
> • Персонаж не останавливается посреди маршрута.
> • Автоход идёт без лишней задержки между шагами.
> • После обрыва связь восстанавливается сама.
> • Таймеры работы и склада не вешают загрузку.
> • Лог боя остаётся на месте при любом масштабе страницы.
>
> Что добавлено
> • От 2 до 10 страниц списка сразу: рюкзак, рынок, аукцион, склад.
> • Перевод червонных из меню по правому клику на ник.
> • Обмен предметами в руках между боевыми комплектами одной кнопкой.
>
> Каждую правку можно выключить: откройте вкладку с игрой и нажмите значок расширения.
>
> Расширение не играет за вас и не собирает данные.
>
> Неофициальное расширение от игроков. С администрацией Mist не связано.

**Скриншоты:** `1-popup.png`

**Сайт:** https://templars-clan.online/extensions/fix-my-mist

## Chrome

- Архив: `dist/fix-my-mist-chrome.zip`
- Язык: русский. Категория: «Игры»
- Значок: `extension/icons/128.png`. Маленькая плитка: `tile-440x280.png`
- Контент для взрослых (Mature content): нет
- Политика конфиденциальности: https://github.com/netherguy4/fix-my-mist/blob/main/PRIVACY.md
- Удалённый код: **нет**
- Сбор данных: ничего не отмечать, три подтверждения внизу отметить
- Оплата: бесплатно. Видимость: общедоступно. Регионы: все

**Единственное назначение:**

> Fixes client bugs and interface inconveniences in the browser game Mist (mist-game.ru).

**Доступ к сайтам:**

> mist-game.ru: content scripts patch the game client on its own pages and keep settings and a short diagnostic log in the game site's localStorage. templars-clan.online: the content script only answers the clan site with the installed extension version, so its install pages can show "Installed". It runs on the whole site because navigation between pages does not reload the document. It reads nothing and sends nothing elsewhere.

## Firefox

- Архив: `dist/fix-my-mist-firefox.zip`
- Распространение: на этом сайте (On this site)
- Платформа: только Firefox для компьютера
- Генераторы и сборщики кода: да, приложить архив исходников (`git archive --format=zip -o source.zip HEAD`). Скрипт сборки создаёт часть файлов
- Адрес (slug): `fix-my-mist`
- Категория: Games & Entertainment
- Лицензия: All Rights Reserved
- Политика конфиденциальности: не нужна, данные не собираются

## Заметки рецензенту (Chrome: инструкции для проверки, Firefox: Notes to Reviewer)

> Unofficial fan extension for the browser game Mist (mist-game.ru), not affiliated with its developers. It fixes client bugs: frozen battle animations, interrupted routes, extra delays between route steps, lost connections, repeated refresh requests, a misplaced battle log. It also adds multi-page lists (x2 to x10), a button that swaps held items between battle kits, and a "Transfer" item in the nickname context menu. That item only opens the game's own currency transfer dialog with the account number filled in: the player enters the amount and confirms. Each feature can be turned off in the popup.
>
> fix-my-mist.js runs in the page's main world because it patches functions of the game client. The code is not minified and loads no remote code. fixes.js is a readable list of feature titles copied from fix-my-mist.js by build.mjs. Settings and a short diagnostic log stay in the game site's localStorage. No data is collected or sent. Repository: https://github.com/netherguy4/fix-my-mist
>
> The fixes work after signing in to the game. The popup can be checked on any open https://www.mist-game.ru/ tab.
>
> mist-game.ru does not send its intermediate certificate, so a new Firefox profile may show SEC_ERROR_UNKNOWN_ISSUER. This is a server issue unrelated to the extension.
>
> On templars-clan.online the extension only answers the site with its version number.
