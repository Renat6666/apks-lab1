---
name: build-and-test
description: Налаштовує складання (npm scripts) і юніт-тестування (Jest) Hello World-проєкту, створює локальні скрипти CI ci.sh та ci.bat.
---

# build-and-test

## Коли застосовувати

- Каркас проєкту вже існує (`src/index.js`, `package.json`), але немає тестів або скриптів складання.

## Вхідні дані

| Параметр        | Типове значення | Опис                               |
|-----------------|-----------------|------------------------------------|
| `test_framework`| `jest@29`       | фреймворк тестування               |
| `build_dir`     | `build`         | каталог результатів складання      |
| `exe_name`      | `hello`         | ім'я виконуваного файлу             |

## Що створюється

| Файл                 | Призначення |
|----------------------|-------------|
| `scripts/build.js`   | копіює `src/` у `build/lib/`, створює `build/hello` (POSIX, з shebang і правом виконання) та `build/hello.cmd` (Windows) |
| `tests/mathops.test.js` | тести Jest: `BasicAddition`, `AdditionWithNegative`, `AdditionWithZero` |
| `package.json`       | devDependency `jest`; scripts `build`, `test` (`jest --ci`), `clean` |
| `ci.sh`              | `npm ci` → `npm run build` → `npm test` → запуск `build/hello` (bash, `set -euo pipefail`) |
| `ci.bat`             | те саме для Windows (`cmd`), після кожної команди — перевірка `%ERRORLEVEL%` |

Скрипти `ci.sh` / `ci.bat` — єдине місце, де описано складання й тестування. Workflow лише
викликає їх, тому локальний запуск і CI виконують одні й ті самі кроки.

## Перевірки

1. `npm ci` завершується з кодом 0, `package-lock.json` існує.
2. `npm run build` створює `build/hello` і `build/hello.cmd`.
3. `./build/hello` (або `build\hello.cmd`) друкує `Hello, World!`.
4. `npm test` — усі тести пройдено, серед них `BasicAddition`.
5. `./ci.sh` (`ci.bat`) завершується з кодом 0.

## Типова помилка

Тест падає (`Expected: 5, Received: …`) → `npm test` повертає 1 → `ci.sh` зупиняється на
цьому кроці завдяки `set -e`. Дія: показати вивід Jest, виправити код або тест, повторити.

## Ідемпотентність

`scripts/build.js` перед копіюванням очищає лише власний каталог `build/` (і тільки його);
повторний запуск дає той самий результат. Наявні тести не перезаписуються — додаються лише
відсутні тест-кейси; наявні npm scripts не змінюються.

## Приклад

Вхід: `test_framework=jest@29`. Очікувано: `Tests: 3 passed, 3 total`, `build/hello` друкує
`Hello, World!`.
