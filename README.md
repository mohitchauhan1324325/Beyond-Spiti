# Beyond Spiti

### Find your way to the extraordinary.

A one-page travel experience introducing first-time visitors to the landscapes, landmarks, and practical considerations of Spiti Valley, Himachal Pradesh, India.

[![React](https://img.shields.io/badge/React-UI-149ECA?logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-build-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-styles-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

**[Live Demo](https://beyond-spiti1.vercel.app/)** · **[GitHub Repository](https://github.com/mohitchauhan1324325/Beyond-Spiti)**

## Overview

Beyond Spiti is a responsive, single-page destination guide for travellers planning a first visit to Spiti Valley. It combines an immersive introduction to the region with highlights of notable places and practical guidance for preparing for a high-altitude trip.

## Features

- **Cinematic hero** with a destination introduction and call to action.
- **Destination highlights** for Key Monastery, Chandratal Lake, and Dhankar Village.
- **Practical travel guide** covering acclimatization, changing weather, seasonal access, and altitude-related safety.
- **Responsive layouts** designed for mobile and desktop screens.
- **Motion and transitions** for the hero, destination cards, and interactive elements.
- **Mobile navigation menu** with links to the page’s main sections.

## Technology Stack

| Technology | Role |
| --- | --- |
| [React](https://react.dev/) | Builds the page interface and interactive mobile navigation. |
| [Vite](https://vite.dev/) | Provides the development server and production build tooling. |
| [Tailwind CSS](https://tailwindcss.com/) | Styles the responsive layouts and visual design. |
| [Framer Motion](https://motion.dev/) | Adds entrance and in-view animations. |
| [Lucide React](https://lucide.dev/) | Supplies interface icons. |

## Screenshots

No screenshots are currently included in the repository. View the deployed site in the [Live Demo](https://beyond-spiti1.vercel.app/).

## Project Structure

```text
beyond-spiti/
├── public/
│   ├── images/
│   │   ├── chandratal.webp
│   │   ├── dhankar.webp
│   │   ├── hero.webp
│   │   ├── key-monastery.webp
│   │   └── travel-guide.webp
│   ├── apple-touch-icon.png
│   ├── beyond-spiti-logo.png
│   ├── favicon-16x16.png
│   ├── favicon-32x32.png
│   └── favicon.ico
├── src/
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── CREDITS.md
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

## Getting Started

### Prerequisites

- Node.js and npm
- Git

### Run locally

```bash
git clone https://github.com/mohitchauhan1324325/Beyond-Spiti.git
cd Beyond-Spiti
npm install
npm run dev
```

Vite prints the local development URL in the terminal.

### Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local Vite development server. |
| `npm run build` | Create a production build. |
| `npm run preview` | Preview the production build locally. |
| `npm run lint` | Run ESLint. |

## Lighthouse Scores

| Category | Score |
| --- | ---: |
| Performance | 100 |
| Accessibility | 95 |
| Best Practices | 100 |
| SEO | 100 |

## Assets & Credits

Project photography is credited to its respective creators and sources. See [CREDITS.md](./CREDITS.md) for attribution and license details.

## Future Improvements

- Add a printable packing checklist and more detailed trip-planning guidance.
- Provide links to current road, weather, and travel advisories.
- Improve keyboard and screen-reader testing across interactive elements.
- Add project screenshots to document the desktop and mobile experience.
