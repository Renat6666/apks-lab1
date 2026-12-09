---
mode: agent
description: Створює початковий Hello World-проєкт на JavaScript за skill project-scaffold.
---

# create-project

Застосуй skill [project-scaffold](../skills/project-scaffold/SKILL.md) з параметрами
`language=javascript`, `project_name=hello`, `node_version=>=20`.

## Передумови
- Виконано `git-init` (існують `.git/` і `.gitignore`).
- `node --version` ≥ 20.

## Дії
1. Створи відсутні файли: `src/mathops.js`, `src/index.js`, `package.json`, `README.md`.
2. Наявні файли не перезаписуй; доповни лише відсутні поля `package.json`.

## Очікувані файли
`src/mathops.js`, `src/index.js`, `package.json`, `README.md`.

## Перевірка
- `node src/index.js` → `Hello, World!`, код 0.

## Помилка
Немає `.gitignore` → «Спочатку виконайте git-init». Node.js < 20 → «Потрібен Node.js 20+».
