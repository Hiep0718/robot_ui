@echo off
echo 🤖 Robot Exhibition - APK Builder
echo ==================================
echo.

where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Node.js khong duoc cai dat. Tai tu https://nodejs.org/
    pause
    exit /b 1
)

echo ✅ Node.js version:
node -v
echo.

echo 📦 Cai dat dependencies...
call npm install

echo.
echo 🔨 Build Next.js app...
call npm run build

echo.
echo 📱 Them Android platform...
call npx cap add android

echo.
echo 🔄 Sync voi Android...
call npx cap sync android

echo.
echo ✅ Hoan tat! Tiep theo:
echo    1. Mo Android Studio: npx cap open android
echo    2. Build APK: Build - Build APK(s)
echo    3. APK nam trong: android/app/build/outputs/apk/
echo.
pause
