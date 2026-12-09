# Архітектура агента build-engineer

## Яку проблему вирішує агент

Ручне налаштування навіть простого проєкту на трьох ОС призводить до типових помилок:
різні команди складання на Windows і Linux, забуті рядки в `.gitignore` (`node_modules/`
у Git), дубльовані кроки CI при повторному налаштуванні, «зелений» CI, який насправді
не запускає тести. Агент фіксує процес у файлах, виконує його однаково щоразу та не вважає
роботу завершеною без незалежної перевірки `check`.

## Компоненти

| Компонент | Файл | Роль |
|-----------|------|------|
| manifest | `.github/agents/build-engineer.agent.md` | роль, межі відповідальності, правила, заборони, критерії завершення |
| skill `project-scaffold` | `.github/skills/project-scaffold/SKILL.md` | каркас: `src/`, `package.json`, README, `.gitignore` |
| skill `build-and-test` | `.github/skills/build-and-test/SKILL.md` | npm scripts, `scripts/build.js`, тести Jest, `ci.sh`, `ci.bat` |
| skill `github-actions` | `.github/skills/github-actions/SKILL.md` | `.github/workflows/ci.yml` з матрицею трьох ОС |
| command `git-init` | `.github/prompts/git-init.prompt.md` | Git і `.gitignore` |
| command `create-project` | `.github/prompts/create-project.prompt.md` | викликає `project-scaffold` |
| command `create-build` | `.github/prompts/create-build.prompt.md` | викликає `build-and-test` |
| command `create-actions` | `.github/prompts/create-actions.prompt.md` | викликає `github-actions` |
| command `check` | `.github/prompts/check.prompt.md` + `scripts/check.js` | лише перевірка, код 0/1 |
| orchestrator `init` | `.github/prompts/init.prompt.md` | `git-init → create-project → create-build → create-actions → check` |

## Схема взаємодії

```
            build-engineer.agent.md  (правила для всіх кроків)
                         │
   init ─► git-init ─► create-project ─► create-build ─► create-actions ─► check
                          │                  │                 │              │
                  project-scaffold     build-and-test     github-actions  scripts/check.js
                          │                  │                 │
                 src/, package.json   tests/, ci.sh/.bat     ci.yml
```

## Передача даних між етапами

Дані передаються через файлову систему. Кожна command починає з перевірки передумов —
наявності файлів, створених попереднім кроком:

| Command | Передумова | Результат для наступного кроку |
|---------|------------|--------------------------------|
| `git-init` | Git встановлено | `.git/`, `.gitignore` |
| `create-project` | `.gitignore` | `src/index.js`, `package.json` |
| `create-build` | `src/index.js`, `package.json` | `ci.sh`, `ci.bat`, `package-lock.json`, тести |
| `create-actions` | `ci.sh`, `ci.bat` | `.github/workflows/ci.yml` |
| `check` | усе вище | код виходу 0/1 |

## Обробка помилок оркестратором

- Кожен крок повертає статус OK/FAIL; при FAIL `init` зупиняється, показує причину та
  команду, яку слід перезапустити. Наступні кроки не виконуються.
- `check` нічого не виправляє — лише повідомляє. Це запобігає ситуації, коли агент
  «підганяє» результат під перевірку.
- Скрипти `ci.sh` (`set -euo pipefail`) і `ci.bat` (перевірка `%ERRORLEVEL%`) повертають
  ненульовий код при будь-якій помилці, тому CI теж не може бути «зеленим» з упалими тестами.

## Відповідність файлів середовищу

Використано формат GitHub Copilot для VS Code: агенти — `*.agent.md` у `.github/agents/`,
команди (prompt files) — `*.prompt.md` у `.github/prompts/`, skills — `SKILL.md` у
`.github/skills/<name>/`. Структура збігається з рекомендованою в методичних вказівках;
замість `CMakeLists.txt` для варіанта JavaScript використано `package.json` (npm scripts).
