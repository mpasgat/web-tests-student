# UI тесты Testboard

Учебный проект школы QA Авито на **JavaScript и Playwright Test** для сайта [Testboard](https://testboard.avito.com/).

Сделайте **один форк** этого репозитория в свой аккаунт. В нём вы напишете первый UI-тест, затем примените Page Object и выполните лабораторную. Готовых решений в исходной заготовке нет.

Все задания доступны заранее для подготовки. **Сейчас выполняйте и сдавайте только первую практику по автоматизации UI.** Архитектуру и лабораторную можно изучить заранее; к их выполнению и сдаче переходите после соответствующих занятий и объявления преподавателя. Продолжайте работу в этом же форке.

## Задания

| Задание | Когда выполнять | Что нужно сделать | Результат |
| --- | --- | --- | --- |
| [Практика по автоматизации UI](docs/01-first-test.md) | **Сейчас** | Проверить ошибки пустой формы входа | Один тест с двумя проверками |
| [Практика по архитектуре](docs/02-architecture.md) | **Для ознакомления — следующее занятие** | После изучения ООП и архитектуры перенести первый тест на Page Object и добавить два сценария | Три независимых теста, включая вход через API с фикстурой |
| [Лабораторная работа](docs/03-laboratory.md) | **Для ознакомления — после блока практик** | Проверить создание объявлений и избранное, реализовать подготовку и очистку данных | 10 UI-тестов: 5 на публикацию объявления и 5 на избранное |

Каталоги pages, helpers, configs и fixtures создавайте по мере выполнения соответствующих заданий. Для первой практики достаточно tests/empty-login.spec.js.

## Подготовка

1. Установите [Node.js](https://nodejs.org/en/download) версии 22.15 или новее и [Git](https://git-scm.com/downloads). Используйте WebStorm или VS Code.
2. На странице [qa-course-avito/web-tests-student](https://github.com/qa-course-avito/web-tests-student) нажмите **Fork**, выберите свой аккаунт и затем **Create fork**.
3. В своём форке нажмите **Code** и скопируйте HTTPS-адрес. Клонируйте именно свой репозиторий:

```bash
git clone https://github.com/YOUR_GITHUB_LOGIN/web-tests-student.git
cd web-tests-student
npm ci
npx playwright install chromium
```

В команде замените YOUR_GITHUB_LOGIN на свой GitHub-логин. Если при создании форка изменили имя репозитория, используйте его адрес и название папки. Для отправки изменений настройте [аутентификацию GitHub](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/about-authentication-to-github).

Первую практику выполняйте гостем. Для сценария «Вход через API» в практике по архитектуре подготовьте учебный аккаунт и локальный .env по .env.example. Этот аккаунт можно использовать и в лабораторной. Фотография assets/test-photo.png понадобится для объявлений.

## Запуск и отладка

```bash
# Все тесты проекта
npm test

# Запуск с видимым браузером
npm test -- --headed

# Пошаговая отладка в Playwright Inspector
npm test -- --debug

# Интерактивный режим Playwright
npm test -- --ui

# Открыть HTML-отчёт после запуска
npm run report
```

В исходном tests/empty-login.spec.js оставлен throw с сообщением TODO. До реализации сценария запуск завершится этой ошибкой. Замените заготовку своим тестом и удалите throw.

При падении Playwright сохраняет screenshot и trace в test-results. В HTML-отчёте можно открыть trace; локально его также можно посмотреть командой `npx playwright show-trace`, указав путь к trace.zip. Результаты запусков и данные сессии исключены из Git.

## Структура проекта

Тест первой практики перенесён на Page Object в [tests/practice/login.spec.js](tests/practice/login.spec.js), старый tests/empty-login.spec.js удалён.

| Модуль | Что делает |
| --- | --- |
| [pages/basePage.js](pages/basePage.js) | Хранит page текущего теста, `open(path)` открывает страницу |
| [pages/mainPage.js](pages/mainPage.js) | Главная: `openLogin()` открывает попап входа, `openProfile()` открывает профиль через меню пользователя |
| [pages/loginPopupPage.js](pages/loginPopupPage.js) | Попап входа: кнопка отправки, ошибки email и пароля, `submit()`, `openRegistration()` |
| [pages/registrationPage.js](pages/registrationPage.js) | Форма регистрации, `register({ firstName, email, password })` |
| [pages/profilePage.js](pages/profilePage.js) | Профиль: локатор email |
| [helpers/auth.js](helpers/auth.js) | `login()` получает сессию через `POST /api/v1/auth/login`, `applyAuthToLocalStorage()` кладёт её в localStorage и открывает главную |
| [fixtures/auth.fixture.js](fixtures/auth.fixture.js) | Фикстура `authedPage` — страница с уже выполненным входом |
| [configs/environment.js](configs/environment.js) | Читает .env, отдаёт `baseURL` и `loadCredentials()` |

В [tests/practice/login.spec.js](tests/practice/login.spec.js) три теста, каждый разбит на Arrange, Act и Assert:

1. **Пустая форма** — гостевая page, проверяются «Email обязателен» и «Пароль обязателен».
2. **Вход через API** — `authedPage`, через меню открывается профиль и проверяется email из `E2E_USER_EMAIL`.
3. **★ Регистрация** — гостевая page, регистрируется новый пользователь, в профиле проверяется введённый email.

Для теста входа через API скопируйте `.env.example` в `.env` и заполните `E2E_USER_EMAIL` и `E2E_USER_PASSWORD`. Без .env гостевые тесты тоже запускаются.

```bash
# Весь набор
npm test -- tests/practice

# Каждый тест отдельно
npm test -- tests/practice -g "пустая форма"
npm test -- tests/practice -g "вход через API"
npm test -- tests/practice -g "регистрация"

# Весь набор три раза подряд
npm test -- tests/practice --repeat-each=3

# Отчёт
npm run report
```

## Сохранение работы

После выполнения задания проверьте состав изменений, создайте коммит и отправьте его в свой форк:

```bash
git status
git add tests/empty-login.spec.js
git commit -m "Add first UI test"
git push origin main
git rev-parse HEAD
```

Преподавателю передайте ссылку на свой форк и SHA коммита текущего задания. Сохраните тест и продолжайте работу в этом же репозитории после следующих занятий; повторный форк не нужен. Для следующих заданий добавляйте в коммит созданные модули и тесты.

В Git не должны попадать .env, пароли, токены, сохранённые сессии, node_modules и результаты запусков. Перед отправкой проверяйте `git diff --cached`.

## Полезные ссылки

- [Playwright на JavaScript](https://playwright.dev/docs/intro)
- [Локаторы](https://playwright.dev/docs/locators)
- [Проверки expect](https://playwright.dev/docs/test-assertions)
- [Page Object — к практике по архитектуре](https://playwright.dev/docs/pom)
- [Спецификация API Testboard — к лабораторной](https://testboard.avito.com/docs/swagger.json)
- [Как сделать форк репозитория](https://docs.github.com/en/pull-requests/how-tos/work-with-forks/fork-a-repo)
