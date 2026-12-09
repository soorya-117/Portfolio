# Soorya G — Portfolio

Personal portfolio website built with Vite, React, TypeScript (strict), Tailwind CSS, Motion, and Lucide icons.

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

To run a production build locally:

```bash
npm run build
npm run preview
```

## Edit Content

All personal data lives in `src/data/` so you can update content without touching component code:

- `src/data/site.ts` — site URL, brand name, navigation links, and feature flags (`hasResume`, `showResearchDetails`)
- `src/data/profile.ts` — name, headline, bio, contact email, social links, and About bento tiles
- `src/data/skills.ts` — skill categories and linked project IDs
- `src/data/projects.ts` — project cards and architecture highlights
- `src/data/research.ts` — research summary and status
- `src/data/journey.ts` — education and internship timeline
- `src/data/certifications.ts` — text-only certification entries
- `src/data/achievements.ts` — achievements list (section stays hidden while empty)

## Add a Project

1. Add a new entry to `projectsData` in `src/data/projects.ts`.
2. Optionally link relevant skills in `src/data/skills.ts` by adding the new project `id` to `projectIds`.

## Deploy on Netlify

This repository includes `netlify.toml`:

- **Build command:** `npm run build`
- **Publish directory:** `dist`
- **Node version:** `22`

Netlify automatically deploys pushes to `main` and detects the `contact` form via the hidden static form in `index.html`.
