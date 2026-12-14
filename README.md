# Django Backend Project

Backend часть веб-приложения, разработанная с использованием Python и Django.

## Содержание

1. [Технологии](#технологии)
2. [Структура проекта](#структура-проекта)
3. [Требования](#требования)
4. [Установка проекта](#установка-проекта)
5. [Запуск сервера](#запуск-сервера)
6. [Создание администратора](#создание-администратора)
7. [Работа с Git и GitHub](#работа-с-git-и-github)
8. [Работа с ветками](#работа-с-ветками)
9. [Частые Git-команды](#частые-git-команды)
10. [Решение проблем](#решение-проблем)

---

## Технологии

В проекте используются:

- Python 3.13+
- Django
- Django REST Framework
- Django CORS Headers
- Pillow
- SQLite
- Git и GitHub

## Структура проекта

```text
2kurssession1-1/
│
├── backend/
│   ├── bookings/
│   ├── config/
│   ├── tours/
│   ├── users/
│   ├── venv/
│   ├── manage.py
│   ├── db.sqlite3
│   └── requirements.txt
│
├── .gitignore
└── README.md
```

## Требования

Перед началом работы необходимо установить:

- Python 3.13 или совместимую версию.
- Git.
- Visual Studio Code (рекомендуется).

Проверить установку Python:

```bash
python3 --version
```

Проверить Git:

```bash
git --version
```

## Установка проекта

### 1. Клонирование репозитория

Откройте терминал и выполните:

```bash
git clone <GITHUB_REPOSITORY_URL>
```

Перейдите в папку проекта:

```bash
cd 2kurssession1-1
```

### 2. Перейдите в backend

```bash
cd backend
```

### 3. Создайте виртуальное окружение

```bash
python3 -m venv venv
```

Виртуальное окружение необходимо для изоляции библиотек проекта от других Python-проектов.

### 4. Активируйте виртуальное окружение

Для macOS и Linux:

```bash
source venv/bin/activate
```

После активации в начале строки терминала должно появиться:

```text
(venv)
```

Для Windows PowerShell:

```powershell
venv\Scripts\Activate.ps1
```

### 5. Установите зависимости

```bash
python3 -m pip install -r requirements.txt
```

Файл `requirements.txt` содержит список необходимых библиотек и их версий.

Если файла нет, его можно создать командой:

```bash
python3 -m pip freeze > requirements.txt
```

## Запуск сервера

После установки зависимостей необходимо выполнить миграции базы данных:

```bash
python3 manage.py migrate
```

Запустите Django-сервер:

```bash
python3 manage.py runserver
```

После успешного запуска проект будет доступен по адресу:

http://127.0.0.1:8000/

Для остановки сервера используйте:

```text
Control + C
```

## Создание администратора

Чтобы получить доступ к административной панели Django, выполните:

```bash
python3 manage.py createsuperuser
```

Введите необходимые данные:

- Username — логин администратора.
- Email — электронная почта.
- Password — пароль.

После создания администратора откройте:

http://127.0.0.1:8000/admin/

Войдите, используя созданные данные.

## Работа с Git и GitHub

### 1. Проверка состояния проекта

```bash
git status
```

Команда показывает изменённые, добавленные и удалённые файлы.

### 2. Проверка текущей ветки

```bash
git branch
```

Активная ветка отмечается символом `*`.

### 3. Добавление изменений

Добавить все изменения:

```bash
git add .
```

Добавить конкретный файл:

```bash
git add backend/manage.py
```

### 4. Создание Commit

```bash
git commit -m "Описание изменений"
```

Примеры:

```bash
git commit -m "Add authentication"
git commit -m "Update tours API"
git commit -m "Fix bookings"
git commit -m "Update backend dependencies"
```

Commit сохраняет изменения в локальной истории Git.

### 5. Отправка изменений на GitHub

Чтобы отправить изменения в основную ветку `main`:

```bash
git push origin main
```

При первом push новой ветки:

```bash
git push -u origin main
```

После этого изменения появятся в GitHub.

## Работа с ветками

Рекомендуется создавать отдельную ветку для каждой новой задачи, чтобы не изменять основную ветку `main` напрямую.

### 1. Посмотреть список веток

```bash
git branch
```

### 2. Переключиться на main

```bash
git switch main
```

### 3. Получить последние изменения

```bash
git pull origin main
```

### 4. Создать новую ветку

Например, для работы над авторизацией:

```bash
git switch -c feature/authentication
```

Другие примеры названий:

```bash
git switch -c feature/tours
git switch -c feature/bookings
git switch -c feature/user-profile
```

Команда `git switch -c` одновременно создаёт новую ветку и переключает на неё.

### 5. Отправить новую ветку на GitHub

```bash
git push -u origin feature/authentication
```

### 6. Объединить ветку с main

После завершения разработки:

1. Откройте репозиторий на GitHub.
2. Перейдите в раздел Pull requests.
3. Нажмите New pull request.
4. Выберите:
   - Base: `main`
   - Compare: `feature/authentication`
5. Создайте Pull Request.
6. Проверьте изменения и выполните Merge pull request.

После успешного объединения можно вернуться на основную ветку:

```bash
git switch main
```

И получить последние изменения:

```bash
git pull origin main
```

## Частые Git-команды

| Команда | Назначение |
|---|---|
| `git status` | Проверить состояние файлов |
| `git branch` | Посмотреть ветки |
| `git branch -a` | Посмотреть все локальные и удалённые ветки |
| `git switch main` | Переключиться на main |
| `git switch -c name` | Создать новую ветку |
| `git add .` | Добавить изменения |
| `git commit -m "message"` | Создать commit |
| `git push origin main` | Отправить main на GitHub |
| `git pull origin main` | Получить изменения из main |
| `git log --oneline` | Посмотреть историю commit |
| `git diff` | Посмотреть незаписанные изменения |
| `git stash` | Временно убрать незакоммиченные изменения |
| `git stash pop` | Вернуть временно убранные изменения |

## Типичный рабочий процесс команды

Рекомендуемый порядок работы при разработке:

**1.** Получить актуальный код:

```bash
git switch main
git pull origin main
```

**2.** Создать ветку для своей задачи:

```bash
git switch -c feature/my-task
```

**3.** Написать и проверить код.

**4.** Добавить изменения:

```bash
git add .
```

**5.** Создать Commit:

```bash
git commit -m "Add my task"
```

**6.** Отправить ветку на GitHub:

```bash
git push -u origin feature/my-task
```

**7.** Создать Pull Request и объединить изменения с `main`.

Так команда сможет работать над разными задачами параллельно.

## Решение проблем

### ModuleNotFoundError: No module named 'django'

Django не установлен в активном виртуальном окружении.

Решение:

```bash
python3 -m pip install -r requirements.txt
```

### Error: That port is already in use

Порт 8000 уже занят другим процессом.

Запустите сервер на другом порту:

```bash
python3 manage.py runserver 8001
```

### No changes added to commit

Git не видит добавленных для commit изменений.

Решение:

```bash
git add .
git status
git commit -m "Update project"
```

### Everything up-to-date

GitHub сообщает, что новых commit для отправки нет.

Проверьте состояние:

```bash
git status
git log --oneline -5
```

При наличии незакоммиченных изменений сначала выполните `git add .` и `git commit`.

### No module named 'rest_framework'

Установите:

```bash
python3 -m pip install djangorestframework
```

### No module named 'corsheaders'

Установите:

```bash
python3 -m pip install django-cors-headers
```

### Pillow is not installed

Установите:

```bash
python3 -m pip install Pillow
```

После установки новых библиотек обновите `requirements.txt`:

```bash
python3 -m pip freeze > requirements.txt
```

---

## Важные рекомендации

- Не отправляйте папку `venv` в GitHub.
- Не публикуйте пароли, API-ключи и секретные настройки.
- Не храните секреты непосредственно в исходном коде.
- Перед началом работы получайте последние изменения через `git pull`.
- Для новых функций используйте отдельные ветки.
- Перед отправкой изменений проверяйте `git status`.
- Не выполняйте принудительный `git push --force` без согласования с командой.

**Основная ветка проекта: `main`.**

**Формат работы команды: Feature Branch → Commit → Push → Pull Request → Merge.**
