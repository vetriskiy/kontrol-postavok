#!/bin/bash

# Запуск приложения "Контроль поставок"

echo ""
echo "========================================"
echo "  Контроль поставок"
echo "  Система управления поставками"
echo "========================================"
echo ""

# Перейти в директорию скрипта
cd "$(dirname "$0")"

# Проверка Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js не установлен!"
    echo "Пожалуйста установите Node.js с https://nodejs.org/"
    exit 1
fi

echo "✓ Node.js: OK"
echo ""

# Проверка node_modules
if [ ! -d "node_modules" ]; then
    echo "📦 Устанавливаю зависимости..."
    npm install
    if [ $? -ne 0 ]; then
        echo "❌ Ошибка при установке зависимостей!"
        exit 1
    fi
    echo "✓ Зависимости установлены"
    echo ""
fi

echo "🚀 Запускаю приложение..."
echo ""
echo "Откройте браузер: http://localhost:3000"
echo ""
echo "Для остановки нажмите Ctrl+C"
echo ""

npm run dev
