@echo off
setlocal EnableExtensions
chcp 65001 >nul
cd /d "%~dp0"
title Voyage Travel - Curated Expeditions (Desktop)

echo ========================================================
echo    VOYAGE TRAVEL - LUXURY EXPEDITIONS (DESKTOP)
echo ========================================================
echo.

echo [1/3] Node.js va npm tekshirilmoqda...
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo.
    echo [XATOLIK] Kompyuteringizda Node.js topilmadi!
    echo Iltimos, avval rasmiy saytdan LTS versiyasini o'rnating: https://nodejs.org
    echo O'rnatgandan so'ng, ushbu faylni qayta bosing.
    echo.
    pause
    exit /b 1
)
where npm >nul 2>nul
if %errorlevel% neq 0 (
    echo.
    echo [XATOLIK] npm topilmadi! Node.js ni qayta o'rnating: https://nodejs.org
    echo.
    pause
    exit /b 1
)
for /f "tokens=*" %%v in ('node -v') do echo [OK] Node.js topildi: %%v
echo.

echo [2/3] Loyiha paketlari tekshirilmoqda...
if not exist "node_modules" (
    echo Paketlar birinchi marta o'rnatilmoqda (npm install^)...
    call npm install
    if %errorlevel% neq 0 (
        echo.
        echo [OGOHLANTIRISH] Oddiy o'rnatishda xatolik, --legacy-peer-deps bilan qayta urinilmoqda...
        call npm install --legacy-peer-deps
        if %errorlevel% neq 0 (
            echo.
            echo [XATOLIK] Paketlarni o'rnatib bo'lmadi. Internet aloqasini tekshiring va qayta urinib ko'ring.
            pause
            exit /b 1
        )
    )
) else (
    echo [OK] node_modules mavjud.
)
echo.

echo [3/3] Voyage Travel serveri ishga tushirilmoqda...
echo Server tayyor bo'lishi bilan brauzer avtomatik ochiladi: http://localhost:3000
echo Serverni to'xtatish uchun ushbu oynani yoping yoki Ctrl+C bosing.
echo.

start "" /b powershell -NoProfile -WindowStyle Hidden -Command "for ($i=0; $i -lt 60; $i++) { try { $r = Invoke-WebRequest -UseBasicParsing -Uri 'http://localhost:3000/api/health' -TimeoutSec 1; if ($r.StatusCode -eq 200) { Start-Process 'http://localhost:3000'; break } } catch {}; Start-Sleep -Milliseconds 500 }"

call npm run dev
if %errorlevel% neq 0 (
    echo.
    echo [XATOLIK] Server to'xtab qoldi. Yuqoridagi xabarlarni tekshiring.
)
pause
