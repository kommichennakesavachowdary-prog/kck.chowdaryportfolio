# KCK CHOWDARY — Personal Portfolio Website

A futuristic, responsive personal portfolio website for **Kommi Chenna Kesava Chowdary (KCK CHOWDARY)** — Computer Science & Engineering (Artificial Intelligence & Data Science) student at Dhanalakshmi Srinivasan University, developer, and creative video editor.

## Highlights

- **Brand Identity & Theme Switcher:** Built around **KCK CHOWDARY** with a default **Midnight Dark Bento** theme (`#080D18` background, `#0F172A` section surfaces, `#141F32` Bento cards, `#55C8FF` & `#8B5CF6` accents) plus 1-click **Daylight** and **Cyber** theme switching persisted in `localStorage`.
- **Responsive Navigation:** Sticky glassmorphic navbar with active section highlighting, Hero quick-jump chips, top scroll progress indicator, and an accessible mobile hamburger menu.
- **Hero & Profile Frame:** Animated role rotator, action buttons (`View My Projects`, `Download Resume`, `GitHub`, `LinkedIn`, `Email`), and your portrait photo in the Hero profile frame.
- **About & Education Sections:** Dedicated **About Me** biography and profile snapshot, followed by a dedicated **Education** section featuring `B.Tech – CSE (AI & DS)` at Dhanalakshmi Srinivasan University and a modern education timeline.
- **Technical Skills:** Organized cards for Programming (`Python`, `C`, `JavaScript`), Web Development (`HTML5`, `CSS3`, `JavaScript`), and Developer Tools (`Git`, `GitHub`, `VS Code`).
- **Creative Skills:** Dedicated visual cards for `Video Editing`, `YouTube Video Editing`, `Instagram Reels Editing`, `Thumbnail Design`, `Poster Design`, and `AI Video Creation`.
- **Featured Project Concepts:**
  - **01: CrickAuction – IPL Auction Simulator**
  - **02: Nova AI – Personal AI Assistant**
- **Resume Section:** Interactive inline resume preview, full modal viewer with print-to-PDF support, and downloadable placeholder resume until your PDF is uploaded.
- **Contact Section ("Let's Connect"):** Client-side form validation with instant in-page Web3Forms delivery, plus Gmail (`kommichennakesavachowdary@gmail.com`), mail app, and copy fallbacks alongside GitHub and LinkedIn links.

## Project Structure

```text
MyWebSite/
├── index.html                  # Semantic HTML5 document & SEO metadata
├── vercel.json                 # Vercel static deployment configuration
├── .nojekyll                   # Ensures GitHub Pages serves all files cleanly
├── README.md                   # Documentation & deployment guide
├── css/
│   ├── variables.css           # Design tokens & themes (Midnight, Daylight, Cyber)
│   ├── base.css                # Reset, accessibility, scroll progress, typography
│   ├── layout.css              # Sticky navbar, theme toggle, mobile drawer, footer
│   ├── components.css          # Glass cards, buttons, badges, modals, forms
│   └── sections.css            # Section-specific layouts & responsive rules
├── js/
│   ├── data.js                 # Centralized portfolio content & asset paths
│   ├── particles.js            # Theme-aware canvas particle network
│   ├── animations.js           # Scroll reveal, active nav tracking, role rotator
│   ├── components.js           # Dynamic UI rendering & modal builders
│   └── main.js                 # Theme switcher, validation, resume & menu logic
└── assets/
    ├── images/
    │   ├── profile.jpg
    │   ├── crickauction-thumb.jpg
    │   └── nova-ai-thumb.jpg
    └── resume/                 # Drop your finalized PDF resume here
```

## Customization Guide

All configurable content lives in `js/data.js`:

1. **Add Your Profile Photo:**
   - Save your portrait image as `assets/images/profile.jpg`.
   - In `js/data.js`, set `profilePhotoPath: 'assets/images/profile.jpg'`.
2. **Add Your Resume PDF:**
   - Save your PDF as `assets/resume/KCK_Chowdary_Resume.pdf`.
   - In `js/data.js`, set `resumePdfPath: 'assets/resume/KCK_Chowdary_Resume.pdf'`.
3. **Contact Email:**
   - Configured as `kommichennakesavachowdary@gmail.com` in `index.html` and `js/data.js` (`email`).
   - Optionally integrate a backend or service like Formspree / EmailJS in `js/main.js`.
4. **Add Live Project URLs:**
   - When CrickAuction or Nova AI is deployed, add its URL to `demoUrl` in `js/data.js` to display the Live Demo button automatically.

## Running Locally

Because this project uses pure static HTML5, CSS3, and vanilla JavaScript with zero build dependencies, you can preview it with any static server:

```bash
npx serve .
```

## Deployment

### Vercel
1. Push this repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com/).
3. Keep Framework Preset as **Other** (no build command needed, output directory `.`) and deploy.

### GitHub Pages
1. Push this repository to GitHub.
2. Go to **Settings -> Pages**.
3. Select **Deploy from a branch**, choose `main` and `/ (root)`, and save.
