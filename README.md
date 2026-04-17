# Cordova Android Login Application

A professional, responsive login application built with Apache Cordova for cross-platform Android and iOS deployment.

## 📋 Features

- **Responsive Design**: Works seamlessly on all screen sizes and orientations
- **Professional UI**: Modern gradient background, smooth animations, and intuitive layout
- **Form Validation**: Client-side validation for username and password fields
- **Layout Managers**: Uses Flexbox and CSS Grid for responsive layouts
- **Cross-Platform**: Cordova-based app runs on Android and iOS
- **Native Dialogs**: Uses Cordova dialogs for alerts and confirmations
- **Secure**: Placeholder for backend authentication integration

## 🎨 UI Components

### Layout Elements:
1. **Header Section** - Circular profile image with styling
2. **Title Label** - Welcome message with app description
3. **Form Inputs** - Username and password fields with labels
4. **Buttons** - Submit and Reset buttons in a grid layout
5. **Footer** - Sign-up link

### Layout Managers Used:
- **Flexbox**: Main container, form layout, input groups
- **CSS Grid**: Button container (2-column responsive grid)
- **Media Queries**: Responsive design for different screen sizes

## 📱 Testing Credentials

Use these credentials for testing the login:
- **Username**: admin | **Password**: admin123
- **Username**: user | **Password**: user123
- **Username**: demo | **Password**: demo123

## 🚀 Setup Instructions

### Prerequisites
- Node.js and npm installed
- Java Development Kit (JDK 8 or higher)
- Android SDK installed
- Gradle (usually comes with Android Studio)
- Cordova CLI installed globally

### 1. Install Cordova CLI
```bash
npm install -g cordova
```

### 2. Install Project Dependencies
```bash
npm install
```

### 3. Add Android Platform
```bash
cordova platform add android
```

### 4. Add Required Plugins
```bash
cordova plugin add cordova-plugin-whitelist
cordova plugin add cordova-plugin-splashscreen
cordova plugin add cordova-plugin-dialogs
```

Or use:
```bash
npm run plugin-add
```

## 🔨 Build & Run

### Build for Android
```bash
npm run build-android
```
or
```bash
cordova build android --release
```

### Run on Android Device
```bash
npm run run-android
```

### Run on Android Emulator
```bash
npm run emulate-android
```

### Build for iOS
```bash
npm run build-ios
```

## 📁 Project Structure

```
cordova/
├── www/                    # Web assets
│   ├── index.html         # Main login page
│   └── cordova.js         # Cordova library (generated)
├── css/
│   └── styles.css         # Responsive styles with Flexbox & Grid
├── js/
│   └── app.js            # Application logic
├── images/               # App images (logo, splash screen)
├── config.xml           # Cordova configuration
├── package.json         # Dependencies and scripts
└── README.md           # This file
```

## 🎯 Validation Rules

- **Username**: Minimum 3 characters required
- **Password**: Minimum 6 characters required
- Both fields are required

## 📝 Customization

### Change App Name
Edit `config.xml`:
```xml
<name>Your App Name</name>
```

### Change Package ID
Edit `config.xml`:
```xml
<widget id="com.yourcompany.appname">
```

### Add Header Image
Replace the image path in `www/index.html`:
```html
<img src="path/to/your/image.png" alt="App Logo">
```

### Modify Styling
Edit `css/styles.css` to customize:
- Colors and gradients
- Fonts and sizes
- Button styles
- Responsive breakpoints

## 🔐 Security Notes

- Current app uses mock authentication for testing
- For production, integrate with a secure backend API
- Never store passwords in plaintext
- Use HTTPS for all backend communications
- Implement proper session management

## 🛠️ Troubleshooting

### Android SDK Path Issues
Set `ANDROID_HOME` environment variable:
```bash
set ANDROID_HOME=C:\Users\YourName\AppData\Local\Android\Sdk
```

### Gradle Build Issues
```bash
cordova platform remove android
cordova platform add android
cordova build android
```

### Plugin Installation Issues
```bash
cordova plugin remove cordova-plugin-dialogs
cordova plugin add cordova-plugin-dialogs@2.0.1
```

## 📞 Support

For Cordova documentation, visit: https://cordova.apache.org/docs/

## 📄 License

Apache License 2.0

## 👥 Author

Cordova Developer

---

**Last Updated**: 2026
