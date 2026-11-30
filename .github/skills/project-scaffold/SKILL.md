---
name: project-scaffold
description: Створює мінімальний Hello World на JavaScript (Node.js) — src/, package.json, README, .gitignore. Застосовуй, коли в репозиторії ще немає вихідного коду застосунку.
---

# project-scaffold

## Коли застосовувати

- Репозиторій порожній або в ньому немає `src/index.js`.
- Потрібно відновити відсутні файли каркаса, не чіпаючи наявних.

## Вхідні дані

| Параметр       | Типове значення | Опис                                   |
|----------------|-----------------|----------------------------------------|
| `language`     | `javascript`    | мова проєкту (для цього агента лише JS) |
| `project_name` | `hello`         | назва пакета npm і виконуваного файлу   |
| `node_version` | `>=20`          | мінімальна версія Node.js (`engines`)   |

## Що створюється

| Файл                | Вміст |
|---------------------|-------|
| `src/mathops.js`    | модуль з функцією `add(a, b)` (CommonJS, `module.exports`) |
| `src/index.js`      | точка входу: друкує `Hello, World!` та `2 + 3 = 5`; код виконується лише при прямому запуску (`require.main === module`) |
| `package.json`      | `name`, `version`, `private: true`, `engines.node`, `bin.hello`, script `start` |
| `README.md`         | ПІП, група, варіант, опис і спосіб запуску (лише якщо файлу немає; інакше доповнити розділ «Запуск») |
| `.gitignore`        | `node_modules/`, `build/`, `coverage/`, `*.log`, `.env`, `.DS_Store` |

## Перевірки

1. `node src/index.js` виводить рядок `Hello, World!` і завершується з кодом 0.
2. `node -e "require('./src/mathops').add(2,3)===5 || process.exit(1)"` — код 0.
3. `node -e "JSON.parse(require('fs').readFileSync('package.json'))"` — `package.json` валідний.
4. `.gitignore` містить `node_modules/` і `build/` (кожен рядок — рівно один раз).

## Типова помилка

`node: command not found` або версія Node.js нижча за 20 — каркас створено, але перевірка 1
не проходить. Дія: зупинитись, повідомити користувачу потрібну версію Node.js, файли не змінювати.

## Ідемпотентність

Повторний запуск не перезаписує наявні `src/*.js` і `README.md`; у `package.json` додаються
лише відсутні поля; у `.gitignore` — лише відсутні рядки.

## Приклад

Вхід: `project_name=hello`. Очікуваний результат: файли з таблиці вище, перевірки 1–4 — PASS.
