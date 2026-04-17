# Asset Setup Guide

## 📸 Header Image Setup

The login screen includes a header image (profile/logo) that appears at the top of the form.

### Current Configuration
- Location: `images/header-image.png`
- Size: 100px × 100px (circular)
- Style: Bordered with shadow effect

### Steps to Add Your Header Image

#### 1. Prepare Your Image
- **Recommended Size**: 200px × 200px (PNG format)
- **Format**: PNG, JPG, or WEBP
- **Aspect Ratio**: Square (1:1)
- **Background**: Transparent PNG recommended

#### 2. Place Image in Project
Copy your image to:
```
cordova/
└── images/
    └── header-image.png
```

#### 3. Reference in HTML
The HTML already references it:
```html
<img src="../images/header-image.png" alt="App Logo" class="header-image">
```

#### 4. Styling (Already Applied)
```css
.header-image {
    width: 100px;
    height: 100px;
    border-radius: 50%;        /* Circular shape */
    object-fit: cover;         /* Maintains aspect ratio */
    border: 4px solid #667eea; /* Purple border */
    box-shadow: 0 5px 15px rgba(102, 126, 234, 0.3);
}
```

### Quick Image Generation

#### Option 1: Use Placeholder Service
Update `index.html`:
```html
<img src="https://via.placeholder.com/100/667eea/ffffff?text=Login" 
     alt="App Logo" class="header-image">
```

#### Option 2: Use Online Logo Maker
- Looka.com
- Canva.com
- Logomaker.com

#### Option 3: Create Simple Logo
Use simple shapes in any graphics editor:
- Initials in a circle
- Company icon
- Brand color background

## 🖼️ Splash Screen Setup

The app includes support for splash screens shown during app startup.

### Splash Screen Configuration

1. **Create Splash Image**
   - Size: 1280 × 1920px (9:16 aspect ratio)
   - Format: PNG or JPG
   - Safe area: Center 540 × 720px

2. **Add to Project**
   ```
   cordova/
   └── www/
       └── img/
           └── splash.png
   ```

3. **Configure in config.xml**
   ```xml
   <plugin name="cordova-plugin-splashscreen" spec="~5.0.2" />
   <splash src="www/img/splash.png" />
   ```

4. **Show/Hide Programmatically**
   ```javascript
   // Hide splash after app loads
   if (navigator.splashscreen) {
       navigator.splashscreen.hide();
   }
   ```

## 🎭 App Icons Setup

Professional app icons for different sizes and devices.

### Icon Sizes Required

#### Android Icons
```
ldpi    : 36 × 36
mdpi    : 48 × 48
hdpi    : 72 × 72
xhdpi   : 96 × 96
xxhdpi  : 144 × 144
xxxhdpi : 192 × 192
```

#### iOS Icons
```
iPhone Spotlight        : 120 × 120
iPhone App             : 180 × 180
iPad Spotlight         : 152 × 152
iPad App              : 167 × 167 (iPad Pro)
App Store Icon        : 1024 × 1024
```

### Adding Icons to config.xml

```xml
<!-- Android Icons -->
<platform name="android">
    <icon src="www/img/android-icon-192.png" density="xxhdpi" />
    <icon src="www/img/android-icon-144.png" density="xhdpi" />
    <icon src="www/img/android-icon-96.png" density="hdpi" />
    <icon src="www/img/android-icon-72.png" density="mdpi" />
    <icon src="www/img/android-icon-48.png" density="ldpi" />
</platform>

<!-- iOS Icons -->
<platform name="ios">
    <icon src="www/img/ios-icon-1024.png" width="1024" height="1024" />
    <icon src="www/img/ios-icon-180.png" width="180" height="180" />
    <icon src="www/img/ios-icon-152.png" width="152" height="152" />
    <icon src="www/img/ios-icon-120.png" width="120" height="120" />
</platform>
```

## 📁 Recommended Assets Structure

```
cordova/
├── www/
│   ├── index.html
│   ├── img/
│   │   ├── logo.png          (App logo)
│   │   ├── splash.png        (Splash screen)
│   │   ├── android-icon-192.png
│   │   ├── android-icon-144.png
│   │   ├── android-icon-96.png
│   │   ├── android-icon-72.png
│   │   ├── android-icon-48.png
│   │   ├── ios-icon-1024.png
│   │   ├── ios-icon-180.png
│   │   ├── ios-icon-152.png
│   │   └── ios-icon-120.png
│   ├── css/
│   └── js/
└── images/
    └── header-image.png      (Login screen header)
```

## 🎯 Image Optimization Tips

### 1. Reduce File Sizes
```bash
# Using ImageMagick
convert input.png -quality 85 output.png

# Using online tools
# tinypng.com, compressor.io, imgbot.co
```

### 2. Use Correct Formats
- **PNG**: When you need transparency
- **JPG**: For photographs
- **WEBP**: For modern web (better compression)

### 3. Responsive Image Sizes
```html
<!-- Use srcset for responsive images -->
<img src="images/logo-small.png"
     srcset="images/logo-small.png 1x,
             images/logo-large.png 2x"
     alt="Logo">
```

## 🔄 Dynamic Image Loading

### Load Image from Device Camera
```javascript
function loadImageFromCamera() {
    navigator.camera.getPicture(
        function(imageData) {
            var image = document.getElementById('headerImage');
            image.src = 'data:image/jpeg;base64,' + imageData;
        },
        function(message) {
            console.log('Failed: ' + message);
        },
        {
            quality: 50,
            destinationType: Camera.DestinationType.DATA_URL,
            targetWidth: 200,
            targetHeight: 200
        }
    );
}
```

### Load Image from Gallery
```javascript
function loadImageFromGallery() {
    navigator.camera.getPicture(
        function(imageData) {
            var image = document.getElementById('headerImage');
            image.src = imageData;
        },
        function(message) {
            console.log('Failed: ' + message);
        },
        {
            quality: 50,
            sourceType: Camera.PictureSourceType.PHOTOLIBRARY,
            destinationType: Camera.DestinationType.FILE_URI,
            targetWidth: 200,
            targetHeight: 200
        }
    );
}
```

## 🖌️ Customizing Colors

### Change Header Image Border Color
Edit `css/styles.css`:
```css
.header-image {
    border: 4px solid #667eea;  /* Change this color */
}
```

### Change Background Gradient
```css
body {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    /* Use your colors here */
}
```

### Change Button Colors
```css
.submit-button {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    /* Or use single color: background: #FF6B6B; */
}

.reset-button {
    background: #f5f5f5;
    border: 2px solid #e0e0e0;
}
```

## 📸 Free Image Resources

### Logo/Icon Sources
- Flaticon.com
- Icons8.com
- Iconfinder.com
- Pexels.com
- Unsplash.com

### Image Generation Tools
- Placeholder.com
- Via.placeholder.com
- Lorempicsum.com
- Dummyimage.com

### Design Tools
- Canva.com (Free tier)
- Figma.com (Free tier)
- Pixlr.com (Free online editor)

## 🔐 Best Practices

✅ Keep images optimized (< 100KB for web)
✅ Use proper formats for different use cases
✅ Provide alternative text (alt attributes)
✅ Test on different devices and sizes
✅ Use responsive image techniques
✅ Consider offline availability
✅ Cache images for better performance

---

**Next Step**: Add your custom images and rebuild the app!
