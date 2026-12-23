# Voyage Travel - Kompyuterda Ishga Tushirish Qo'llanmasi

Ushbu ZIP arxiv ichida **Voyage Travel** loyihasining to'liq ishlaydigan nusxasi (`voyage-travel/` papkasi) joylashgan:
- `src/` — React + TypeScript + Tailwind CSS frontend
- `server.ts` va `server/` — Express backend API
- `data/voyage_db.json` — Barcha sayohat yo'nalishlari, bronlar va so'rovlar bazasi
- `public/` — Rasmlar, favicon va PWA piktogrammalar
- `scripts/` — ZIP paketni qayta yig'ish skripti
- `start-windows.bat` / `start-mac-linux.sh` — 1 bosishda ishga tushirish fayllari

---

## Talablar
Kompyuteringizda **Node.js** (v18 yoki v20/v22 LTS) o'rnatilgan bo'lishi kerak:
- Yuklab olish: https://nodejs.org

---

## 1. Windows da ishga tushirish
1. `voyage-travel-desktop.zip` faylini istalgan joyga (masalan, Desktop ga) chiqarib oling (**Extract All**).
2. `voyage-travel` papkasiga kiring va **`start-windows.bat`** faylini 2 marta bosing.
3. Birinchi marta internet orqali kerakli paketlar (`npm install`) o'rnatiladi, so'ng server ishga tushib brauzerda avtomatik **`http://localhost:3000`** ochiladi.

---

## 2. macOS / Linux da ishga tushirish
1. Arxivni oching va terminal orqali `voyage-travel` papkasiga kiring.
2. Quyidagi buyruqni bering:
   ```bash
   chmod +x start-mac-linux.sh
   ./start-mac-linux.sh
   ```
3. Server ishga tushgach brauzerda **`http://localhost:3000`** ochiladi.

---

## 3. Qo'lda ishga tushirish (Terminal / VS Code)
```bash
npm install
npm run dev
```
Production rejimda ishga tushirish uchun:
```bash
npm run build
# macOS / Linux:
NODE_ENV=production npm start
# Windows (PowerShell):
$env:NODE_ENV="production"; npm start
```

---

## 4. Sozlamalar va Admin Panel
- Admin bo'limiga saytning pastki qismidagi (**Staff Portal**) havolasi orqali kiriladi.
- Standart admin paroli: `admin123`
- Parolni o'zgartirish uchun `.env.example` faylidan nusxa olib `.env` nomlang va `ADMIN_PASSWORD` qiymatini tahrirlang.

---

## 5. Brauzerdan alohida Desktop dastur (PWA) sifatida o'rnatish
Saytni Chrome yoki Edge brauzerida ochib, manzil satrining o'ng burchagidagi **O'rnatish (Install)** belgisini bossangiz, u alohida oyna sifatida ish stolingizga o'rnatiladi.
