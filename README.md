# Shafayet Chowdhury — Portfolio

A responsive, editorial-style personal portfolio for software engineering and AI research.

## Run locally

No build step is required. Open `index.html` in a browser, or serve this folder with a local static server:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Add your personal assets

The site works without these files because designed fallbacks are included. To use your own files, add:

- `assets/portrait.webp` — primary portrait used in the hero.
- `assets/about.webp` — optional second portrait or research/work photo.
- `assets/Shafayet-Chowdhury-Resume.pdf` — current résumé PDF for the download button.
- `assets/social-card.png` — included 1200 × 630 social sharing image; replace it with a custom graphic if desired.

The HTML currently keeps the personal links and factual portfolio information supplied in the original markup. Review every status, metric, date and claim before publishing updates.

## Contact form

The contact form retains the FormSubmit endpoint already present in the original portfolio. FormSubmit may require an initial email activation. Test it after deployment and consider adding any anti-spam or privacy notices you need.

## Deploy

This is a static website and can be deployed to GitHub Pages, Netlify, Vercel, or another static hosting provider. For GitHub Pages, publish the contents of this folder from the repository root (or configure the chosen folder as the Pages source).

## Features

- Responsive layout for desktop, tablet and mobile.
- Light/dark theme toggle with saved preference.
- Mobile navigation and keyboard Escape handling.
- Scroll progress indicator.
- Reduced-motion support and reveal-on-scroll transitions.
- Filterable project list.
- Copy email and dataset citation actions.
- SEO metadata and Person structured data.
- Accessible labels, landmarks, focus styles and image fallbacks.
