# 📥 IMAGE DOWNLOAD INSTRUCTIONS

## Complete List of Images for Hosting

This document contains ALL images you need to download and save in the `/images` folder for your project to work when hosted outside of Figma Make.

---

## ✅ IMAGES TO DOWNLOAD (8 Total)

### 🎨 **From Figma (3 images)** - Export from your Figma file

#### 1. logo.png
- **Source:** Your Figma design file
- **Original reference:** `figma:asset/558c4dbe4d4769374980e78f6a735d9d217994c5.png`
- **Used in:** Navbar.tsx
- **How to export:** 
  1. Open your Figma file
  2. Find the logo asset
  3. Right-click → Export → PNG
  4. Save as `logo.png` in `/images` folder

#### 2. zodiac-wheel.png
- **Source:** Your Figma design file
- **Original reference:** `figma:asset/d6438ff6e77ee91a131cfc8c995605e507f250d2.png`
- **Used in:** HeroSection.tsx, AboutSection.tsx
- **How to export:**
  1. Open your Figma file
  2. Find the zodiac wheel graphic
  3. Right-click → Export → PNG
  4. Save as `zodiac-wheel.png` in `/images` folder

#### 3. galaxy-background.png
- **Source:** Your Figma design file
- **Original reference:** `figma:asset/d42ef7df0eb328c8f68bee1ca94341997dba18e6.png`
- **Used in:** HeroSection.tsx
- **How to export:**
  1. Open your Figma file
  2. Find the galaxy background image
  3. Right-click → Export → PNG
  4. Save as `galaxy-background.png` in `/images` folder

---

### 📸 **From Unsplash CDN (5 images)** - Download directly

#### 4. astrologer-1.jpg
- **Download URL:** `https://images.unsplash.com/photo-1709906602242-e1d35fc553b1?w=1080&q=80`
- **Description:** Kerala Astrologer
- **Used in:** AboutSection.tsx
- **How to download:**
  1. Copy the URL above
  2. Paste in browser
  3. Right-click image → Save As → `astrologer-1.jpg`
  4. Save in `/images` folder

#### 5. astrologer-2.jpg
- **Download URL:** `https://images.unsplash.com/photo-1732965065899-ef475d640580?w=1080&q=80`
- **Description:** Astrology Work
- **Used in:** AboutSection.tsx
- **How to download:**
  1. Copy the URL above
  2. Paste in browser
  3. Right-click image → Save As → `astrologer-2.jpg`
  4. Save in `/images` folder

#### 6. astrologer-3.jpg
- **Download URL:** `https://images.unsplash.com/photo-1723788217230-74bd85192dba?w=1080&q=80`
- **Description:** Traditional Scholar
- **Used in:** AboutSection.tsx
- **How to download:**
  1. Copy the URL above
  2. Paste in browser
  3. Right-click image → Save As → `astrologer-3.jpg`
  4. Save in `/images` folder

#### 7. astrologer-4.jpg
- **Download URL:** `https://images.unsplash.com/photo-1762838105804-c3264c29a390?w=1080&q=80`
- **Description:** South Indian Astrologer
- **Used in:** AboutSection.tsx
- **How to download:**
  1. Copy the URL above
  2. Paste in browser
  3. Right-click image → Save As → `astrologer-4.jpg`
  4. Save in `/images` folder

#### 8. astrologer-5.jpg
- **Download URL:** `https://images.unsplash.com/photo-1719500495894-980ced7a4c1d?w=1080&q=80`
- **Description:** Vedic Astrology Expert
- **Used in:** AboutSection.tsx
- **How to download:**
  1. Copy the URL above
  2. Paste in browser
  3. Right-click image → Save As → `astrologer-5.jpg`
  4. Save in `/images` folder

---

## 📂 FINAL FOLDER STRUCTURE

After downloading all images, your `/images` folder should contain:

```
/images/
├── logo.png
├── zodiac-wheel.png
├── galaxy-background.png
├── astrologer-1.jpg
├── astrologer-2.jpg
├── astrologer-3.jpg
├── astrologer-4.jpg
└── astrologer-5.jpg
```

---

## ⚠️ EXTERNAL RESOURCES (Must Stay External)

These resources **CANNOT** be localized and must remain as external CDN links:

### 1. Google Fonts
- **Location:** `/styles/globals.css` (Line 2)
- **URL:** `https://fonts.googleapis.com/css2?family=Anek+Malayalam:wght@100..800&family=Noto+Sans+Malayalam:wght@100..900&display=swap`
- **Why:** Malayalam fonts require proper web font loading from Google CDN
- **Status:** ✅ Keep as external CDN

### 2. Google Maps Embed
- **Location:** `/components/AppointmentSection.tsx` (Line 210)
- **Type:** iframe embed
- **Why:** Google Maps requires external embed to function
- **Status:** ✅ Keep as external embed

---

## ✅ CODE UPDATE STATUS

All code has been updated to use local paths:
- ✅ Navbar.tsx - Updated to use `/images/logo.png`
- ✅ HeroSection.tsx - Updated to use `/images/zodiac-wheel.png` and `/images/galaxy-background.png`
- ✅ AboutSection.tsx - Updated to use `/images/zodiac-wheel.png` and `/images/astrologer-*.jpg`

---

## 🚀 READY FOR HOSTING

Once you complete the downloads, your project will be **100% ready** for hosting on:
- Vercel
- Netlify
- GitHub Pages
- Any static hosting platform

---

## 📝 NOTES

- All image paths are now using standard `/images/filename.ext` format
- No `figma:asset` imports remain in the code
- Images are referenced using public path convention for React/Vite projects
- Make sure to maintain exact filenames as specified above

---

**Last Updated:** December 28, 2025
