# IT-клуб «Старт»

Простой учебный сайт для практики по автоматической публикации (59) и обновлению (60).

Сайт: https://akeruuch.github.io/it-club-59-60/

## Файлы

- `index.html` — текст, разделы и навигация.
- `style.css` — цвета, отступы и расположение блоков. В конце — оформление для телефона.
- `script.js` — показывает и скрывает план встречи по нажатию кнопки.
- `images/laptop.svg` — небольшая иллюстрация, нарисованная для проекта.
- `.github/workflows/deploy.yml` — инструкция GitHub Actions для публикации.

Сайт работает без npm, Vite, Docker и базы данных. Для просмотра откройте `index.html` в браузере или через расширение Live Server в VS Code.

## Как обновлять через терминал VS Code

Откройте эту папку в VS Code: «Файл → Открыть папку». Затем «Терминал → Создать терминал».

1. Измените текст в `index.html` или оформление в `style.css` и сохраните файл.
2. Если меняли CSS, увеличьте число в `style.css?v=2` в HTML, например до `v=3`, чтобы браузер загрузил новый файл.
3. Выполните:

```powershell
git status
git add index.html style.css script.js
git commit -m "Update website"
git push origin main
```

4. В репозитории откройте Actions и дождитесь зелёного статуса Deploy Website.
5. Откройте сайт. Если видна старая версия, нажмите Ctrl+F5.

Команды выше предполагают, что изменялись эти три файла. Если добавили картинку, отдельно добавьте её командой `git add images/имя-файла`.

## Как работает deploy.yml

- `push` и `branches: [main]` — запуск после отправки коммита в main.
- `workflow_dispatch` — возможность запуска вручную из Actions.
- `permissions` — права на чтение кода и публикацию Pages.
- `concurrency` — отмена старого запуска, если уже пришло новое обновление.
- `checkout` — получает файлы из репозитория.
- `configure-pages` — подготавливает Pages.
- `upload-pages-artifact` — загружает файлы сайта (`path: '.'` означает корень проекта).
- `deploy-pages` — публикует загруженные файлы.

В Settings → Pages выбран источник GitHub Actions. Отдельная ветка gh-pages не нужна.
Структура workflow взята из лекции. Для загрузки и публикации используются версии из её примера (`upload-pages-artifact@v3` и `deploy-pages@v4`); checkout и configure-pages обновлены. Более новая пара upload v5 / deploy v5 при проверке не обнаружила загруженный артефакт, поэтому оставлена проверенная пара из лекции.

## Откуда информация

Код написан для этого проекта с помощью Codex на основе заданий лекций. Это не готовый проект, скопированный с сайта.

- [GitHub: пользовательский workflow Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages) — этапы публикации и разрешения.
- [GitHub: источник публикации](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) — выбор GitHub Actions в Settings → Pages.
- [GitHub: событие push](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#push) — автоматическое обновление после git push.
- [MDN: HTML](https://developer.mozilla.org/ru/docs/Learn_web_development/Core/Structuring_content) — структура страницы.
- [MDN: CSS](https://developer.mozilla.org/ru/docs/Learn_web_development/Core/Styling_basics) — оформление.
- [MDN: addEventListener](https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener) — обработчик нажатия.
- [MDN: hidden](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/hidden) — скрытие и показ плана.
