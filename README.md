# 🏢 المصدر للمواد الغذائية — Al-Masdar Food Company Website

> **موطن الجودة… الفاخر**  
> Premium Arabic-language food company website — fully static, GitHub Pages ready.

---

## 📋 Project Overview

A modern, mobile-first, Arabic RTL static website for **Al-Masdar Food Company** (المصدر للمواد الغذائية), founded in 2022 in Zawiya, Libya. The site showcases the company's food products (rice, sugar, pasta) and provides contact information.

### Key Features
- ✅ Full **Arabic RTL** support (Cairo / Tajawal fonts)
- ✅ **Mobile-first** responsive design — pixel-perfect on all screen sizes
- ✅ Premium dark **glassmorphism** UI with smooth animations
- ✅ Sticky navbar with **hamburger mobile menu**
- ✅ **Scroll-reveal** animations via IntersectionObserver
- ✅ Animated **hero particles**
- ✅ Contact **form validation** (client-side)
- ✅ **Back-to-top** button & floating **WhatsApp** button
- ✅ Lazy-loading images for fast performance
- ✅ Full **accessibilty** (ARIA labels, keyboard navigation)
- ✅ **SEO** meta tags on all pages

---

## 🗂️ Project Structure

```
almasdar-food-company-website/
├── index.html          # Home page
├── products.html       # Products page
├── contact.html        # Contact page
├── style.css           # Global design system & styles
├── script.js           # Vanilla JS (no frameworks)
├── assets/
│   └── images/
│       ├── logo.png         # Company logo
│       ├── rice-premium.jpg # أرز أبيض فاخر 900 غ
│       ├── rice-small.jpg   # أرز أبيض عبوة صغيرة
│       ├── sugar.jpg        # سكر أبيض
│       └── pasta.jpg        # معكرونة Fell 2.5
└── README.md
```

---

## 🚀 How to Use Locally

### Option 1 — Open Directly (No Server Needed)
```
1. Double-click index.html  →  opens in your browser
```
> All three pages work without any server — pure static HTML/CSS/JS.

### Option 2 — Live Server (Recommended for Development)
```bash
# If you have VS Code, install the "Live Server" extension, then:
Right-click index.html → "Open with Live Server"
```

---

## 📤 Deploy to GitHub Pages

### Step 1 — Create a GitHub Repository
```bash
git init
git add .
git commit -m "Initial commit: Al-Masdar Food Company website"
```

### Step 2 — Push to GitHub
```bash
# Create a new repo on github.com named: almasdar-food-website
git remote add origin https://github.com/YOUR_USERNAME/almasdar-food-website.git
git branch -M main
git push -u origin main
```

### Step 3 — Enable GitHub Pages
```
1. Go to your repository on GitHub
2. Click Settings → Pages (left sidebar)
3. Under "Branch", select: main / root
4. Click Save
5. Wait ~60 seconds, then visit:
   https://YOUR_USERNAME.github.io/almasdar-food-website/
```

---

## 🖼️ Adding Your Images

Place your images in `assets/images/` with these exact names:

| Filename           | Content                          |
|--------------------|----------------------------------|
| `logo.png`         | Company logo (blue hexagonal)    |
| `rice-premium.jpg` | أرز أبيض فاخر — 900 غ bags       |
| `rice-small.jpg`   | Small rice pack bags             |
| `sugar.jpg`        | White sugar bags                 |
| `pasta.jpg`        | Fell 2.5 pasta                   |

> Images should be **≤ 500 KB** for best performance. Use [Squoosh](https://squoosh.app) to compress.

---

## 🏢 Company Details

| Field                | Value               |
|----------------------|---------------------|
| Company Name         | المصدر للمواد الغذائية |
| Founded              | 2022                |
| Location             | الزاوية – ليبيا       |
| Phone / WhatsApp     | 0918932626          |
| رقم الترخيص          | 32332               |
| الغرفة التجارية       | 2099                |
| السجل التجاري         | 05030202528872      |
| السجل الصناعي         | 4167                |

---

## 🛠️ Tech Stack

| Technology         | Version / Details               |
|--------------------|---------------------------------|
| HTML5              | Semantic, ARIA-labelled         |
| CSS3               | Custom properties, Grid, Flexbox|
| JavaScript         | Vanilla ES6+ (no frameworks)    |
| Fonts              | Cairo + Tajawal (Google Fonts)  |

---

## 📱 Browser Support

| Browser       | Support  |
|---------------|----------|
| Chrome 80+    | ✅ Full  |
| Firefox 78+   | ✅ Full  |
| Safari 14+    | ✅ Full  |
| Edge 80+      | ✅ Full  |
| Mobile Safari | ✅ Full  |
| Chrome Android| ✅ Full  |

---

## 📄 License

© 2024 **Al-Masdar Food Company** — All rights reserved.

---

*Built with ❤️ — Premium Arabic static website, GitHub Pages ready.*
