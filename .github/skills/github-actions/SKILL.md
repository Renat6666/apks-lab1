---
name: github-actions
description: Створює .github/workflows/ci.yml з матрицею Windows, Linux і macOS, який лише викликає ci.sh / ci.bat та зберігає виконувані файли як artifacts.
---

# github-actions

## Коли застосовувати

- У репозиторії вже є робочі `ci.sh` і `ci.bat` (результат skill `build-and-test`),
  але немає `.github/workflows/ci.yml` або в ньому бракує однієї з ОС.

## Вхідні дані

| Параметр   | Типове значення                                   | Опис                    |
|------------|---------------------------------------------------|-------------------------|
| `branches` | `develop`, `master`                               | гілки для push / PR      |
| `os_list`  | `ubuntu-latest`, `windows-latest`, `macos-latest` | операційні системи матриці |
| `node`     | `20`                                              | версія Node.js на раннері |

## Що створюється

`.github/workflows/ci.yml` з однією job `build-test` і `strategy.matrix.os`:

1. `actions/checkout@v4` — отримання коду;
2. `actions/setup-node@v4` з `node-version: 20` — конфігурація середовища;
3. `./ci.sh` (Linux, macOS) або `ci.bat` (Windows) — складання і тести;
4. `actions/upload-artifact@v4` — збереження `build/` під іменем `hello-<OS>`.

Workflow **не містить** прямих викликів `npm`, `node` чи `jest` — тільки запуск скриптів.
`fail-fast: false`, щоб результат кожної ОС був видимий окремо.

## Перевірки

1. Файл є валідним YAML (`js-yaml`), має ключі `on.push`, `on.pull_request`, `jobs`.
2. Матриця містить усі три ОС.
3. Кроки викликають `ci.sh` і `ci.bat`; немає рядків `npm `, `jest`, `secrets.`.
4. Після push у GitHub усі три job завершуються зі статусом success.

## Типова помилка

`./ci.sh: Permission denied` на Linux/macOS — скрипт закомічено без біта виконання.
Дія: `git update-index --chmod=+x ci.sh`, новий коміт. (У workflow додатково викликається
`bash ./ci.sh`, тому крок не залежить від біта виконання.)

## Ідемпотентність

Якщо `ci.yml` існує — перевірити відповідність вимогам і доповнити лише відсутні ОС або
кроки; не створювати другий workflow з тією самою метою.

## Приклад

Вхід: стандартні значення. Очікувано: три job `build-test (ubuntu-latest | windows-latest |
macos-latest)` зі статусом success і три artifacts `hello-Linux`, `hello-Windows`, `hello-macOS`.
