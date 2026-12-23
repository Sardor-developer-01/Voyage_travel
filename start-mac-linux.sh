#!/usr/bin/env bash
set -e

cd "$(dirname "$0")"

clear 2>/dev/null || true
echo "========================================================"
echo "   VOYAGE TRAVEL - LUXURY EXPEDITIONS (DESKTOP)"
echo "========================================================"
echo ""

echo "[1/3] Node.js va npm tekshirilmoqda..."
if ! command -v node &> /dev/null; then
    echo "[XATOLIK] Node.js topilmadi! Iltimos, https://nodejs.org dan LTS versiyasini o'rnating."
    exit 1
fi
if ! command -v npm &> /dev/null; then
    echo "[XATOLIK] npm topilmadi! Iltimos, Node.js ni qayta o'rnating."
    exit 1
fi
echo "[OK] Node.js mavjud: $(node -v)"
echo ""

echo "[2/3] Loyiha paketlari tekshirilmoqda..."
if [ ! -d "node_modules" ]; then
    echo "Paketlar birinchi marta o'rnatilmoqda (npm install)..."
    if ! npm install; then
        echo "[OGOHLANTIRISH] --legacy-peer-deps bilan qayta urinilmoqda..."
        npm install --legacy-peer-deps
    fi
fi
echo "[OK] Paketlar tayyor."
echo ""

echo "[3/3] Voyage Travel serveri ishga tushirilmoqda..."
echo "Server tayyor bo'lishi bilan brauzer avtomatik ochiladi: http://localhost:3000"
echo "To'xtatish uchun Ctrl+C bosing."
echo ""

(
    for i in $(seq 1 60); do
        if command -v curl &> /dev/null && curl -sf http://localhost:3000/api/health >/dev/null 2>&1; then
            if command -v open &> /dev/null; then
                open http://localhost:3000 >/dev/null 2>&1 || true
            elif command -v xdg-open &> /dev/null; then
                xdg-open http://localhost:3000 >/dev/null 2>&1 || true
            fi
            exit 0
        fi
        sleep 0.5
    done
) &

npm run dev
