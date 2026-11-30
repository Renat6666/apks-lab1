# apks-lab1 — AI-агент build-engineer (JavaScript / npm / Jest)

Лабораторна робота №1 з дисципліни «Автоматизоване проєктування комп'ютерних систем».

- **Виконав:** Оліферчук Ренат Миколайович, група КІ-408
- **Варіант:** 15 (за таблицею методичних вказівок — варіант 3: JavaScript, npm scripts, Jest)

## Що це

Репозиторій містить AI-агента `build-engineer` для GitHub Copilot (VS Code): manifest,
три skills, шість commands та оркестратор `init`. Агент генерує кросплатформний
Hello World на Node.js, систему складання на npm scripts, юніт-тести Jest, скрипти
`ci.sh`/`ci.bat` та workflow GitHub Actions для Windows, Linux і macOS.

| Гілка            | Вміст |
|------------------|-------|
| `develop`        | лише агент з інструкціями (manifest, skills, commands, документація) |
| `feature/hello-js` | агент + згенерований проєкт, тести, CI, журнал AI |

## Запуск агента

1. Відкрити репозиторій у VS Code з розширеннями GitHub Copilot та Copilot Chat.
2. У Copilot Chat обрати режим **Agent** і агента **build-engineer**.
3. Виконати команду `/init` (оркестратор) або окремі команди:
   `/git-init`, `/create-project`, `/create-build`, `/create-actions`, `/check`.

Докладно — у [docs/usage.md](docs/usage.md); архітектура — у [docs/architecture.md](docs/architecture.md).

## Проєкт Hello World (гілка feature)

```bash
./ci.sh                 # Linux/macOS: npm ci, build, test, запуск
ci.bat                  # Windows
./build/hello           # Hello, World!
node scripts/check.js   # ALL CHECKS PASSED
```

Журнал роботи з AI — [docs/ai-log.md](docs/ai-log.md).
