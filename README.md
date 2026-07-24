# NorthPeak Digital

A production-quality, one-page website for a fictional digital agency built with **vanilla HTML, CSS, and JavaScript** — no frameworks, no libraries.

## Live Preview

Open `index.html` directly in a browser, or deploy to any static host.

## Tech Stack

| Layer      | Technology            |
|------------|-----------------------|
| Markup     | HTML5 (semantic)      |
| Styles     | CSS3 (custom props)   |
| Logic      | Vanilla JavaScript    |
| Fonts      | Inter (Google Fonts)  |
| Hosting    | GitHub Pages / Netlify / Vercel |

## Project Structure

```
.
├── index.html          # Single-page markup
├── style.css           # Design system + component styles
├── script.js           # Interactions (no dependencies)
├── assets/
│   ├── hero-illustration.png
│   ├── testimonial-sarah.png
│   ├── testimonial-james.png
│   └── testimonial-rachel.png
└── README.md
```

## Design Decisions

- **8-point spacing system** using CSS custom properties for consistent vertical rhythm.
- **CSS custom properties** for every design token (colours, fonts, spacing, shadows, radii) — easy to re-theme.
- **Intersection Observer** for scroll-reveal and stat counter animations — no scroll event polling.
- **Mobile navigation** with focus trapping, Escape key dismissal, and body scroll lock.
- **Form validation** with real-time feedback, ARIA attributes, and error announcements.
- **Responsive breakpoints** manually tuned for 360px, 390px, 768px, 1024px, 1280px, and 1440px.
- **`prefers-reduced-motion`** respected — disables all animations for users who prefer it.

## Accessibility

- Skip-to-content link
- Semantic HTML5 landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`)
- Single `<h1>`, proper heading hierarchy throughout
- ARIA labels on interactive elements and landmark regions
- Keyboard-navigable hamburger menu
- Visible focus indicators (`:focus-visible`)
- `role="alert"` on form error messages
- `aria-live="polite"` on form toast
- Decorative elements marked `aria-hidden="true"`
- `.sr-only` utility for screen-reader-only content

## Deployment

This project deploys directly to **GitHub Pages**, **Netlify**, or **Vercel** with no build step required.

```bash
# GitHub Pages — push to main, enable Pages in repo settings
git add -A && git commit -m "deploy" && git push

# Netlify — drag-and-drop the project folder, or connect the repo
# Vercel — import the repo; zero-config deployment
```

## Credits

Built for [Digital Heroes Training Task](https://digitalheroesco.com).

---

&copy; 2026 NorthPeak Digital. All rights reserved.
