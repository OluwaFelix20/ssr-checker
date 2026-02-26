# SSR Checker — Server-Side Rendering Analysis Tool

A professional marketing and demo website for the SSR Checker tool — a comprehensive server-side rendering analysis platform that loads websites twice (with and without JavaScript) to compare server-rendered vs client-rendered output.

Built with vanilla HTML, CSS, and JavaScript. Deployable on Vercel with zero configuration.

![Built by Spinah](https://img.shields.io/badge/Built%20by-Spinah-22d3ee?style=flat-square&logo=data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjgiIGhlaWdodD0iMjgiIHZpZXdCb3g9IjAgMCAyOCAyOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB4PSIyIiB5PSIyIiB3aWR0aD0iMTAiIGhlaWdodD0iMTAiIHJ4PSIyIiBmaWxsPSIjMjJkM2VlIi8+PC9zdmc+)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Vercel](https://img.shields.io/badge/Deploy-Vercel-000?style=flat-square&logo=vercel)

---

## Table of Contents

- [Overview](#overview)
- [Live Features](#live-features)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Deploying to Vercel](#deploying-to-vercel)
- [Customization](#customization)
- [Browser Support](#browser-support)
- [Credits](#credits)
- [License](#license)

---

## Overview

This is the front-facing website for SSR Checker, designed to showcase the tool's capabilities and provide an interactive demo experience. The site includes a simulated SSR analyzer that walks visitors through the full analysis workflow — from URL input to detailed results — so they can understand the tool's value before installing the backend.

The website is a static site with no backend dependencies, making it ideal for deployment on Vercel, Netlify, GitHub Pages, or any static hosting provider.

---

## Live Features

### Header
- Fixed navigation bar with backdrop blur effect
- Scroll-aware styling (border appears on scroll)
- Smooth scroll to all sections
- Fully responsive mobile hamburger menu

### Hero Section
- Animated background with CSS grid overlay and floating glow effects
- Scanning line animation for a technical aesthetic
- Animated stat counters (count-up on scroll)
- Terminal window simulation showing a live SSR analysis log
- Call-to-action buttons linking to the analyzer and documentation

### Features Section
- Six feature cards highlighting core capabilities
- Large featured card with a visual dual-load comparison mockup (server vs client render)
- Hover effects with glow and lift transitions

### How It Works
- Three-step vertical flow with numbered cards
- File format tags, loading bar animations, and output badges
- Connector arrows between steps

### Live Analyzer (Interactive Demo)
- **Single URL analysis**: Enter any URL and see a simulated SSR analysis with progress steps and detailed results
- **Quick-try buttons**: Pre-populated URLs (Next.js, React, Vue, Angular) with realistic sample data
- **Bulk file upload**: Drag-and-drop or browse for CSV, Excel, TXT, or JSON files
- **Progress simulation**: Step-by-step progress bar with status messages
- **Results display**: Quality score, content match percentage, server/client load times, DOM node comparison, and SSR status badge
- **Bulk results table**: Summary metrics and per-URL breakdown table

### Results Showcase
- SSR status classification card (Enabled / Partial / Disabled) with progress bars
- Animated quality score ring (SVG)
- Performance comparison bar chart (server vs client metrics)

### Documentation Section
- Syntax-highlighted code blocks (bash and Python)
- Copy-to-clipboard functionality with visual feedback
- System requirements checklist
- Supported input formats breakdown
- Performance guide table

### Call to Action
- Full-width CTA card with glow background effect
- Links to analyzer and GitHub

### Footer
- Brand description and tagline
- Three-column link navigation (Product, Resources, Connect)
- Spinah logo and attribution with link to [spinah.com](https://spinah.com)
- Copyright notice

### Global
- Back-to-top floating button (appears after scrolling)
- Intersection Observer animations (elements animate in on scroll)
- Full keyboard support (Enter key triggers analysis)
- Mobile-responsive across all breakpoints

---

## Project Structure

```
ssr-checker/
├── index.html          # Main HTML file — all sections and structure
├── css/
│   └── styles.css      # Complete stylesheet — design system, components, responsive
├── js/
│   └── main.js         # All interactivity — analyzer, animations, file upload
├── vercel.json         # Vercel deployment config — routing, caching, security headers
└── README.md           # This file
```

### File Breakdown

| File | Size | Purpose |
|------|------|---------|
| `index.html` | ~36 KB | Semantic HTML structure with all page sections |
| `css/styles.css` | ~18 KB | CSS custom properties, components, animations, responsive breakpoints |
| `js/main.js` | ~12 KB | Analyzer simulation, terminal animation, file upload, scroll effects |
| `vercel.json` | ~0.6 KB | SPA routing, security headers, asset caching |

---

## Getting Started

### Prerequisites

No build tools, frameworks, or package managers required. Just a browser.

### Local Development

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ssr-checker
   ```

2. **Open in browser**
   ```bash
   # Option 1: Direct file open
   open index.html

   # Option 2: Local server (recommended for accurate behavior)
   python3 -m http.server 3000
   # Then visit http://localhost:3000

   # Option 3: Using Node.js
   npx serve .
   ```

3. **Start editing** — Changes to HTML, CSS, or JS are reflected on refresh.

---

## Deploying to Vercel

### Option 1: Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy from the project root
cd ssr-checker
vercel

# For production deployment
vercel --prod
```

### Option 2: Git Integration (Recommended)

1. Push the `ssr-checker` folder to a GitHub, GitLab, or Bitbucket repository
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import the repository
4. Vercel auto-detects the static site — no framework or build settings needed
5. Click **Deploy**

The included `vercel.json` handles:
- **SPA routing**: All paths rewrite to `index.html`
- **Security headers**: `X-Content-Type-Options`, `X-Frame-Options`, `X-XSS-Protection`
- **Asset caching**: CSS and JS files cached for 1 year with immutable flag

### Option 3: Other Hosts

The site works on any static host since it's plain HTML/CSS/JS:
- **Netlify**: Drag the folder into Netlify Drop
- **GitHub Pages**: Push to a `gh-pages` branch or enable Pages in settings
- **Cloudflare Pages**: Connect the repo and deploy
- **AWS S3 + CloudFront**: Upload files to an S3 bucket with static hosting enabled

---

## Customization

### Design Tokens

All visual properties are controlled through CSS custom properties in `css/styles.css`. Update the `:root` block to change the entire theme:

```css
:root {
  --bg-deep: #0a0e17;           /* Page background */
  --bg-card: #141926;           /* Card backgrounds */
  --cyan: #22d3ee;              /* Primary accent color */
  --cyan-dim: #0e7490;          /* Muted accent */
  --text-primary: #e8edf5;      /* Main text */
  --text-secondary: #8b95a8;    /* Secondary text */
  --font-display: 'Outfit';     /* Headings */
  --font-body: 'DM Sans';       /* Body text */
  --font-mono: 'JetBrains Mono'; /* Code */
}
```

### Analyzer Sample Data

The demo analyzer uses pre-defined data for known domains and generates random data for unknown URLs. Edit the `sampleData` object in `js/main.js` to customize:

```javascript
const sampleData = {
  'your-site.com': {
    score: 95,
    match: 98,
    status: 'enabled',      // 'enabled' | 'partial' | 'disabled'
    serverTime: '0.7s',
    clientTime: '1.5s',
    serverNodes: 920,
    clientNodes: 1050,
    jsFiles: 10
  },
};
```

### Adding New Sections

The HTML follows a consistent pattern for each section:

```html
<section class="your-section" id="your-section">
  <div class="container">
    <div class="section-header">
      <span class="section-tag">Tag</span>
      <h2 class="section-title">Title</h2>
      <p class="section-desc">Description</p>
    </div>
    <!-- Section content -->
  </div>
</section>
```

### Updating the Spinah Attribution

The footer includes the Spinah logo loaded directly from `spinah.com`. To use a local copy instead:

1. Download the logo from `https://spinah.com/wp-content/uploads/2025/01/spinah_cyan_png.png`
2. Save it to an `assets/` folder in the project
3. Update the `src` attribute in the footer:

```html
<img src="assets/spinah_cyan_png.png" alt="Spinah" class="spinah-logo">
```

---

## Browser Support

| Browser | Version | Status |
|---------|---------|--------|
| Chrome | 90+ | ✅ Full support |
| Firefox | 88+ | ✅ Full support |
| Safari | 14+ | ✅ Full support |
| Edge | 90+ | ✅ Full support |
| Mobile Chrome | 90+ | ✅ Full support |
| Mobile Safari | 14+ | ✅ Full support |

The site uses modern CSS features (custom properties, `clamp()`, `backdrop-filter`, CSS grid, `mask-image`) and JavaScript APIs (`IntersectionObserver`, `navigator.clipboard`, `async/await`) that are well-supported in all modern browsers.

---

## Performance

The site is optimized for fast loading with no build step:

- **Zero JavaScript frameworks** — vanilla JS only
- **No bundler overhead** — ships exactly what's written
- **Three Google Fonts** loaded via `preconnect` for fast font delivery
- **CSS animations** preferred over JavaScript for visual effects
- **Lazy intersection** — animations only trigger when sections scroll into view
- **Immutable caching** — Vercel config caches assets for 1 year

Typical Lighthouse scores:
- Performance: 95+
- Accessibility: 90+
- Best Practices: 100
- SEO: 95+

---

## Tech Stack

| Layer | Technology | Notes |
|-------|-----------|-------|
| Markup | HTML5 | Semantic elements, ARIA labels |
| Styling | CSS3 | Custom properties, Grid, Flexbox, animations |
| Interactivity | Vanilla JavaScript | ES2020+, async/await, IntersectionObserver |
| Fonts | Google Fonts | Outfit (display), DM Sans (body), JetBrains Mono (code) |
| Icons | Inline SVG | No icon library dependency |
| Deployment | Vercel | Static site, vercel.json for config |

---

## Credits

**Built by [Spinah](https://spinah.com)** — Professional web development, WordPress consulting, and digital solutions.

**SSR Checker** created by **Isreal Oyarinde**.

---

## License

This project is proprietary. All rights reserved.

For licensing inquiries, contact [Spinah](https://spinah.com/contacts/).
