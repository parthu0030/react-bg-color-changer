# React Background Color Changer

A small React app that changes the page background when you click a colour button.

![React](https://img.shields.io/badge/React-19-61DAFB?style=flat&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?style=flat&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4?style=flat&logo=tailwindcss&logoColor=white)
![Status](https://img.shields.io/badge/status-learning%20project-lightgrey?style=flat)

**Live demo:** https://parthu0030.github.io/react-bg-color-changer/

## Overview

One of my first React projects, built to practise `useState` and event handling. Clicking a
colour button updates state, and the background animates to the new colour with a CSS transition.

## Features

- Five colour buttons (red, green, blue, yellow, pink)
- Smooth background transition
- Heading shows the current colour and switches text colour for readability on light backgrounds

## Tech Stack

| Layer | Technology |
| --- | --- |
| UI | React 19 (`useState`) |
| Styling | Tailwind CSS 4 + inline styles |
| Build | Vite 7, ESLint 9 |

## Run locally

Requires Node.js 20 or newer.

```bash
git clone https://github.com/parthu0030/react-bg-color-changer.git
cd react-bg-color-changer
npm install
npm run dev        # starts Vite on http://localhost:5173
```

Other scripts: `npm run build` (production build to `dist/`), `npm run preview`, `npm run lint`.

## Deployment

Every push to `main` is built and published to GitHub Pages by
[`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml). The workflow passes
`--base=/<repo-name>/` to `vite build`, so the local dev server is unaffected.

## What I learned

- Managing a single piece of UI state with `useState`
- Passing values from click handlers to state setters
- Combining Tailwind utility classes with dynamic inline styles

---

Built by **Parth Panchal** · [GitHub](https://github.com/parthu0030) · [LinkedIn](https://www.linkedin.com/in/panchal-parth-5414b6320)
