echo "🤖 Robot Exhibition - APK Builder"
echo "=================================="
echo ""

# Kiểm tra Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js không được cài đặt. Tải từ https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js version: $(node -v)"
echo ""

# Cài đặt dependencies
echo "📦 Cài đặt dependencies..."
npm install

echo ""
echo "🔨 Build Next.js app..."
npm run build

echo ""
echo "📱 Thêm Android platform..."
npx cap add android

echo ""
echo "🔄 Sync với Android..."
npx cap sync android

echo ""
echo "✅ Hoàn tất! Tiếp theo:"
echo "   1. Mở Android Studio: npx cap open android"
echo "   2. Build APK: Build → Build APK(s)"
echo "   3. APK nằm trong: android/app/build/outputs/apk/"
echo ""
