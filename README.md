# Restaurant Page

A modern, modular restaurant website built with JavaScript (ES6+), Webpack 5, and responsive CSS3. This project focuses on Single-Page Application (SPA) tab switching, dynamic DOM generation, modular asset management, and a nature-inspired "Forest Botanical" visual aesthetic.

Part of [The Odin Project](https://www.theodinproject.com/paths/full-stack-javascript/courses/javascript) (JavaScript Course).

---

## 📸 Preview

![Project Preview](src/assets/img/preview.png)

> **Live Demo:** [View Live Site](https://janf1997-sys.github.io/odin-restaurant-page/)

---

## 🛠 Features & Learning Goals

- **Modular Webpack 5 Architecture:**
  - Automated build pipeline bundling ES6 JavaScript, component-level CSS stylesheets, and local assets into a production-ready `dist/` directory.
  - Native Asset Modules handling modern image formats and Variable Fonts (`.woff2`) with cache-busting content hashes.
- **Dynamic DOM Generation & Tab Switching:**
  - Single-Page Application architecture using an object-lookup pattern to transition between tabs (`Home`, `Menu`, `About`).
  - Strict separation of concerns: persistent header and navigation landmarks remain fixed while tab contents dynamically wipe (`replaceChildren()`) and mount into `#content`.
  - Zero hard-coded markup in `#content`; all layouts, cards, figures, and text are assembled purely via vanilla JavaScript.
- **Design Tokens & Component-Level CSS:**
  - Semantic CSS Custom Properties (`:root`) standardizing an earthy color system, surface cards, muted typographic tokens, and layered drop shadows.
  - Modular stylesheet structure splitting global foundation (`main.css`) from component-scoped styles (`home.css`, `menu.css`, `about.css`).
  - Organic visual styling featuring custom 8-value asymmetrical `border-radius` and multi-layered elevation shadows.
- **Local Typography & Performance:**
  - Self-hosted Variable Fonts (`Roboto` and `Oswald`) implemented via `@font-face` for layout stability, zero external render-blocking network calls, and precise font-weight control.
- **Deployment via Git Subtree:**
  - Production-ready artifacts deployed directly from the isolated `dist` directory to GitHub Pages via dedicated `gh-pages` branch synchronization.

---

## 📂 Project Structure

```text
restaurant-page/
├── dist/
│   ├── index.html
│   ├── index.js
│   ├── index.css
│   └── [hashed-assets]
├── src/
│   ├── assets/
│   │   ├── fonts/
│   │   │   ├── Oswald-VariableFont_wght.woff2
│   │   │   └── Roboto-VariableFont_wdth,wght.woff2
│   │   └── restaurant.jpg
│   ├── modules/
│   │   ├── home.js
│   │   ├── menu.js
│   │   └── about.js
│   ├── styles/
│   │   ├── main.css
│   │   ├── home.css
│   │   ├── menu.css
│   │   └── about.css
│   ├── index.html
│   └── index.js
├── .gitignore
├── package.json
├── webpack.config.js
└── README.md
```

---

## 🚀 Tech Stack

- **JavaScript (ES6+):** Modular imports/exports, dynamic DOM orchestration, event handling
- **Build Tooling:** Webpack 5, Webpack CLI, Webpack Dev Server
- **CSS3:** Flexbox, Custom Properties (variables), `@font-face`, 8-value `border-radius`, multi-layered `box-shadow`
- **Environment:** WSL2 (Ubuntu), Node.js, VS Code, Git/GitHub

---

## ⚙️ Local Development

1. **Clone the repository:**

```bash
git clone https://github.com/janf1997-sys/restaurant-page.git
cd restaurant-page
```

2. **Install dependencies:**

```bash
npm install
```

3. **Start local development server:**

```bash
npx webpack serve
```

_Spins up `webpack-dev-server` with hot reloading at `http://localhost:8080`._

4. **Build for production:**

```bash
npx webpack
```

_Compiles, optimizes, and outputs the minified production bundle into the `dist/` directory._

---

## 📄 License

- Code: [MIT License](https://opensource.org/licenses/MIT)
- Fonts: Distributed under the [SIL Open Font License (OFL)](https://scripts.sil.org/ofl)
