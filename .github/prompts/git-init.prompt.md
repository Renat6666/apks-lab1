---
mode: agent
description: Перевіряє Git-репозиторій, створює або доповнює .gitignore і показує стан Git.
---

# git-init

Дотримуйся правил агента `build-engineer`.

## Передумови
- Встановлено `git`; поточний каталог — корінь проєкту.

## Дії
1. Якщо `git rev-parse --is-inside-work-tree` повертає помилку — виконай `git init -b develop`.
   Якщо репозиторій уже існує — нічого не ініціалізуй повторно.
2. Створи `.gitignore`, якщо його немає. Додай лише відсутні рядки:
   `node_modules/`, `build/`, `coverage/`, `*.log`, `.env`, `.DS_Store`.
3. Покажи `git status --short --branch` і поточну гілку.

## Очікувані файли
- `.git/`, `.gitignore`.

## Перевірка
- `git check-ignore -q build/ && git check-ignore -q node_modules/` — код 0.
- Кожен рядок `.gitignore` зустрічається один раз.

## Помилка
`git: command not found` → повідом: «Встановіть Git і повторіть git-init». Інші кроки не запускай.
