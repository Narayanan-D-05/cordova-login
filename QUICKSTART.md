# Quick Start Guide - Cordova Login App

## ⚡ Quick Setup (5 minutes)

### Step 1: Install Cordova
```bash
npm install -g cordova
```

### Step 2: Navigate to Project
```bash
cd cordova
```

### Step 3: Install Dependencies
```bash
npm install
```

### Step 4: Add Android Platform
```bash
cordova platform add android
```

### Step 5: Install Plugins
```bash
npm run plugin-add
```

### Step 6: Build & Run
```bash
cordova build android
cordova run android
```

## 🎮 Testing on Emulator

```bash
# If you have Android emulator running
cordova emulate android
```

## 🔑 Test Login Credentials

```
Username: admin
Password: admin123
```

Or try:
- user / user123
- demo / demo123

## 📱 Check Device Connection

```bash
adb devices
```

## 🐛 Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| `ANDROID_HOME` not set | Set environment variable to Android SDK path |
| Gradle sync fails | Run `cordova platform remove android && cordova platform add android` |
| Plugin not found | Run `npm run plugin-add` |
| Device not detected | Check USB debugging is enabled |

## 📂 File Structure Overview

```
www/
├── index.html          ← Main login page
css/
├── styles.css          ← All styling with Flexbox/Grid
js/
├── app.js             ← Form logic & validation
config.xml            ← App configuration
package.json          ← Dependencies
```

## 🎨 UI Features

✅ Responsive Layout (Flexbox & Grid)
✅ Gradient Background
✅ Form Validation
✅ Smooth Animations
✅ Mobile-Optimized
✅ Cross-Platform

## 🔗 Useful Links

- [Cordova Docs](https://cordova.apache.org/docs/)
- [Android Studio](https://developer.android.com/studio)
- [CSS Flexbox Guide](https://css-tricks.com/snippets/css/a-guide-to-flexbox/)
- [CSS Grid Guide](https://css-tricks.com/snippets/css/complete-guide-grid/)

---

**Need Help?** Check README.md for detailed documentation.
