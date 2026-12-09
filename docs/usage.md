# Використання

## Вимоги

- Node.js 20+ і npm (перевірено з Node.js 22, npm 10);
- Git;
- VS Code + GitHub Copilot / Copilot Chat (для запуску агента).

## Запуск агента

1. `git clone <repo> && cd apks-lab1 && git checkout develop`
2. Відкрити каталог у VS Code, у Copilot Chat вибрати режим **Agent**, агента **build-engineer**.
3. Ввести `/init`. Агент послідовно виконає `git-init`, `create-project`, `create-build`,
   `create-actions`, `check` і зупиниться на першій помилці.
4. Окремі кроки: `/git-init`, `/create-project`, `/create-build`, `/create-actions`, `/check`.

Повторний `/init` на готовому проєкті нічого не змінює й завершується `ALL CHECKS PASSED`.

## Локальне складання і тести (без агента)

Linux / macOS:

```bash
./ci.sh            # npm ci → npm run build → npm test → build/hello
./build/hello      # Hello, World!
```

Windows (cmd):

```bat
ci.bat
build\hello.cmd
```

Окремі npm scripts: `npm run build`, `npm test`, `npm start`, `npm run clean`.

## Перевірка результату

```bash
node scripts/check.js      # ALL CHECKS PASSED, код 0
git check-ignore build/ node_modules/
```
