@echo off
rem Локальний і CI-скрипт для Windows: встановлення залежностей, складання, тести, запуск.
setlocal
cd /d "%~dp0"

echo == npm ci
call npm ci --no-audit --no-fund
if errorlevel 1 exit /b 1

echo == build
call npm run build
if errorlevel 1 exit /b 1

echo == test
call npm test
if errorlevel 1 exit /b 1

echo == run build\hello.cmd
call build\hello.cmd
if errorlevel 1 exit /b 1

echo == CI OK
exit /b 0
