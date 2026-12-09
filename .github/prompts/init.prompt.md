---
mode: agent
description: Оркестратор — послідовно запускає git-init, create-project, create-build, create-actions і check.
---

# init (orchestrator)

Виконай повний сценарій агента `build-engineer`. Кожну команду запускай лише після
успішного завершення попередньої:

1. [git-init](git-init.prompt.md)
2. [create-project](create-project.prompt.md)
3. [create-build](create-build.prompt.md)
4. [create-actions](create-actions.prompt.md)
5. [check](check.prompt.md)

## Правила
- Після кожного кроку — короткий звіт: крок, створені/змінені файли, результат перевірки.
- При першій помилці зупинись, покажи причину й назви команду, яку треба виправити.
  Наступні кроки не виконуй.
- Повторний запуск `init` на вже готовому проєкті не змінює файлів (усі команди ідемпотентні)
  і завершується тим самим `check`.
- Робота вважається завершеною лише тоді, коли `check` вивів `ALL CHECKS PASSED`.

## Підсумковий звіт
Таблиця кроків зі статусами OK/FAIL, перелік створених файлів, вивід `check`.
