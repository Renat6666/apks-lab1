---
mode: agent
description: Налаштовує складання (npm scripts) і тести Jest за skill build-and-test, створює ci.sh та ci.bat.
---

# create-build

Застосуй skill [build-and-test](../skills/build-and-test/SKILL.md)
(`test_framework=jest@29`, `build_dir=build`, `exe_name=hello`).

## Передумови
- Існують `src/index.js` і `package.json` (результат `create-project`).

## Дії
1. `npm install --save-dev jest@29` — лише якщо `jest` ще немає в `devDependencies`.
2. Створи `scripts/build.js`, `tests/mathops.test.js`, `ci.sh`, `ci.bat`, якщо їх немає.
3. Додай відсутні scripts у `package.json`: `build`, `test`, `clean`.
4. Зроби `ci.sh` виконуваним (`chmod +x ci.sh`, у Git — `git update-index --chmod=+x ci.sh`).

## Очікувані файли
`scripts/build.js`, `tests/mathops.test.js`, `ci.sh`, `ci.bat`, `package-lock.json`.

## Перевірка
- `./ci.sh` (Linux/macOS) або `ci.bat` (Windows) — код 0;
- у виводі Jest є `BasicAddition` і `Tests: … passed`.

## Помилка
Немає `src/index.js` → «Спочатку виконайте create-project». Падіння тесту → показати вивід
Jest і зупинитись.
