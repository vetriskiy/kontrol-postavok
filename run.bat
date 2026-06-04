@echo off
REM Запуск приложения "Контроль поставок"

echo.
echo ========================================
echo   Контроль поставок
echo   Система управления поставками
echo ========================================
echo.

cd /d "%~dp0"

REM Проверка Node.js
where node >nul 2>nul
if errorlevel 1 (
    echo ❌ Node.js не установлен!
    echo Пожалуйста установите Node.js с https://nodejs.org/
    pause
    exit /b 1
)

echo ✓ Node.js: OK
echo.

REM Проверка node_modules
if not exist "node_modules" (
    echo 📦 Устанавливаю зависимости...
    call npm install
    if errorlevel 1 (
        echo ❌ Ошибка при установке зависимостей!
        pause
        exit /b 1
    )
    echo ✓ Зависимости установлены
    echo.
)

echo 🚀 Запускаю приложение...
echo.
echo Откройте браузер: http://localhost:3000
echo.
echo Для остановки нажмите Ctrl+C
echo.

npm run dev

pause
