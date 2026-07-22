# 🚀 astroM Terminal Theme

**[🔴 Live Demo: https://munzevihq.github.io/astroM/](https://munzevihq.github.io/astroM/)**

![AstroM Homepage](docs/homepage-wide.png)

**astroM** is a minimalist, incredibly fast, and developer-focused Astro blog theme built with modern web standards. By blending "Terminal" aesthetics with modern UI principles, it offers a unique reading experience for personal blogs, portfolios, and technical documentation.

## ✨ Features

### 🎨 Terminal Aesthetics & Modern Design
- **Animated Hero Section:** A terminal window powered by pure CSS typewriter animations (`$ whoami`, `$ cat vision.txt`), adding a technical and cool welcome to your site.
- **Minimalist & Clean Interface:** A layout that puts content first. It features a distraction-free color palette with full support for three distinct reading experiences:
  - 🌙 **Dark Mode:** A sleek, deep gray environment that is exceptionally easy on the eyes.
  - ☀️ **Light Mode:** A clean, crisp white background for high-contrast reading.
  - 📜 **Paper Mode:** A soft, warm yellow-tinted mode designed to mimic physical paper for long reading sessions without eye strain.

<p align="center">
  <img src="docs/mobile-dark.png" alt="Dark Mode" width="30%">
  <img src="docs/mobile-light.png" alt="Light Mode" width="30%">
  <img src="docs/mobile-readingmode.png" alt="Paper Mode" width="30%">
</p>
- **Fully Responsive:** Flawless rendering on mobile, tablet, and desktop devices.

### ⚙️ Highly Customizable (`config.ts`)
Manage your theme easily from a single file (`src/config.ts`) without getting lost in the code:
- **Dynamic Logo System:** Whether you want to use a `.png/.jpg` image, the default SVG "Rocket" icon, or paste your own custom SVG code, the system adapts intelligently to all scenarios.
- **Social Media Management:** Perfectly aligned social media icons (e.g., circular Facebook, well-proportioned TikTok). Just add your links.
  
  ![Social Footer](docs/social-icons-footer.png)
- **Navigation Management:** Easily add or remove menu links.

### ⚡ Performance & Technology
- **Powered by Astro:** Incredibly fast page transitions and load times with zero JavaScript overhead by default.
- **Tailwind CSS Integration:** Rapid styling and modern design standards (powered by Tailwind v4).
- **Advanced Fuzzy Search:** Powerful search module backed by `fuse.js` that lists results instantly without page reloads.

### 📝 Content & Blog Architecture
- **MDX Support:** Freedom to use JSX components directly inside your Markdown files (`@astrojs/mdx`).
- **Extended Blog Features:**
  - Built-in Category and Tag pagination infrastructure.
  - Multi-author support with dedicated profile pages for each author.
  - Estimated reading time indicator.
- **Full SEO Coverage:** Always ready for search engines and readers with automatic sitemap generation (`@astrojs/sitemap`) and RSS feeds (`@astrojs/rss`).

## 🚀 Quick Start

1. **Clone the repository:**
   ```bash
   git clone https://github.com/munzevihq/astroM.git
   cd astroM
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

## 🛠️ Technical Stack
- **Framework:** Astro
- **Styling:** Tailwind CSS v4
- **Search:** Fuse.js
- **Integrations:** `reading-time`, MDX, Sitemap, RSS

## 📄 License

This project is open-source and licensed under the **MIT License**. You are completely free to use, modify, and distribute it for both personal and commercial projects.

---

<div align="center">
  <strong>The Countryside Lab</strong><br>
  <em>"Where signals arrive and noise stops."</em><br>
  by <a href="https://github.com/munzevihq">munzevihq</a>
</div>
