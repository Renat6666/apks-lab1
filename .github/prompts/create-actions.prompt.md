---
mode: agent
description: Створює .github/workflows/ci.yml за skill github-actions (Windows, Linux, macOS).
---

# create-actions

Застосуй skill [github-actions](../skills/github-actions/SKILL.md).

## Передумови
- Існують `ci.sh` і `ci.bat` (результат `create-build`).

## Дії
1. Якщо `.github/workflows/ci.yml` немає — створи його за skill.
2. Якщо файл є — доповни лише відсутні ОС або кроки, другий workflow не створюй.

## Очікувані файли
`.github/workflows/ci.yml`.

## Перевірка
- YAML валідний; матриця містить `ubuntu-latest`, `windows-latest`, `macos-latest`;
- кроки викликають лише `ci.sh` / `ci.bat`; немає `secrets.`.

## Помилка
Немає `ci.sh` або `ci.bat` → «Спочатку виконайте create-build».
