# Hướng dẫn Build APK Robot Exhibition

## Cách 1: Build nhanh nhất (Sử dụng GitHub - Khuyến nghị)

### Bước 1: Đẩy code lên GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/robot-exhibition.git
git push -u origin main
```

### Bước 2: Sử dụng EAS Build (Expo Application Services)
```bash
npm install -g eas-cli
eas build --platform android --non-interactive
```
APK sẽ được tạo tự động và download trực tiếp.

---

## Cách 2: Build local (Cần Android Studio)

### Bước 1: Cài đặt Node.js (Nếu chưa có)
- Tải từ https://nodejs.org/
- Chọn bản LTS

### Bước 2: Cài đặt Android Studio
- Tải từ https://developer.android.com/studio
- Cài đặt Android SDK (Android 14+)
- Cài đặt Android Virtual Device hoặc kết nối điện thoại

### Bước 3: Tạo dự án Capacitor
```bash
npm install
npx cap add android
```

### Bước 4: Build APK
```bash
npm run build
npx cap sync android
npx cap open android
```

Trong Android Studio:
- Chọn Build → Build Bundle(s) / APK(s) → Build APK(s)
- APK được lưu trong: `android/app/build/outputs/apk/debug/`

### Bước 5: Cài đặt trên điện thoại
```bash
adb install android/app/build/outputs/apk/debug/app-debug.apk
```

---

## Cách 3: Build offline APK (Không cần thiết bị)

Sử dụng Android Emulator:
```bash
npm run cap:build
npx cap open android
# Trong Android Studio: Build → Build APK(s)
```

---

## Quick Commands

```bash
# Cài đặt dependencies
npm install

# Build app
npm run build

# Sync với Android
npx cap sync android

# Mở Android Studio
npx cap open android

# Cài APK trên điện thoại (sau build)
adb install android/app/build/outputs/apk/debug/app-debug.apk
```

---

## Troubleshooting

**Lỗi: "adb not found"**
- Thêm đường dẫn Android SDK vào PATH
- Windows: `C:\Users\YOUR_NAME\AppData\Local\Android\Sdk\platform-tools`

**Lỗi: "capacitor not found"**
```bash
npm install -g @capacitor/cli
```

**Muốn chạy thử trước khi build APK:**
```bash
npm run dev
# Mở http://localhost:3000 trong trình duyệt
```

---

**Cách nhanh nhất: Dùng cách 1 (GitHub + EAS) - Tự động build cloud**
