<div align="center">

# Rehan Chalana — Portfolio

**A space-themed, terminal-inspired developer portfolio.**

React 19 · TypeScript · Vite 8 · Tailwind CSS

[![Live site](https://img.shields.io/badge/live-rehan--chalana.vercel.app-16a34a?style=for-the-badge&logo=vercel&logoColor=white)](https://rehan-chalana.vercel.app)
[![GitHub stars](https://img.shields.io/github/stars/RehanChalana/who-am-i?style=for-the-badge&logo=github&color=16a34a)](https://github.com/RehanChalana/who-am-i/stargazers)
[![License: MIT](https://img.shields.io/badge/License-MIT-16a34a?style=for-the-badge)](./LICENSE)
[![PRs welcome](https://img.shields.io/badge/PRs-welcome-16a34a?style=for-the-badge&logo=git&logoColor=white)](#contributing)

[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)

[**Live site**](https://rehan-chalana.vercel.app) · [**Report a bug**](https://github.com/RehanChalana/who-am-i/issues) · [**Request a feature**](https://github.com/RehanChalana/who-am-i/issues)

</div>

## Screenshots

![Desktop dashboard](docs/screenshots/desktop.jpg)

## Table of contents

- [About](#about)
- [Features](#features)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Environment variables](#environment-variables)
- [Scripts](#scripts)
- [Project structure](#project-structure)
- [Editing content](#editing-content)
- [Deployment](#deployment)
- [Contributing](#contributing)
- [Security](#security)
- [License](#license)

## About

This is my personal portfolio: a desktop-like dashboard with a terminal aesthetic, set against a space background. It brings together my projects, writing, experience, contact details, GitHub activity, and a draggable music player in a single responsive interface.

The layout is built with container queries so the same components reflow cleanly from a phone to an ultrawide monitor. Everything is statically built with Vite, with a single serverless function for the contact form.

## Features

- Responsive terminal/space dashboard with container-query layouts
- Project showcase, experience timeline, and markdown blog
- Contact form backed by a Vercel serverless function and Discord webhook
- GitHub contribution heatmap that adapts to the available card width
- Draggable, collapsible terminal-style music player
- Route-level code splitting, page transitions, and a space-themed background
- Lightweight, dependency-minimal setup with no UI framework

## Tech stack

| Layer | Technology |
| --- | --- |
| Framework | React 19 + TypeScript |
| Build | Vite 8 |
| Styling | Tailwind CSS 3.4 + `@tailwindcss/container-queries` |
| Routing | React Router 7 |
| Content | React Markdown, remark-gfm, rehype-raw |
| UI | react-icons, tech-stack-icons, react-github-calendar |
| Backend | Vercel serverless function (`api/contact.ts`) |
| Analytics | Vercel Analytics |

## Getting started

### Requirements

- Node.js `^20.19.0` or `>=22.12.0`
- npm

### Run locally

```bash
git clone https://github.com/RehanChalana/who-am-i.git
cd who-am-i
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

### Contact form locally

`npm run dev` starts Vite only. The contact form posts to `/api/contact`, which is a Vercel serverless function. To test it locally, use the Vercel CLI:

```bash
npx vercel dev
```

Alternatively, deploy the project to Vercel and test the form there.

## Environment variables

| Variable | Description |
| --- | --- |
| `DISCORD_WEBHOOK_URL` | Discord channel webhook used by the contact form |

Create a local env file:

```bash
cp .env.example .env.local
```

Then set the webhook URL. For local Vercel development:

```env
DISCORD_WEBHOOK_URL=https://discord.com/api/webhooks/...
```

On Vercel, add the same variable under **Project Settings → Environment Variables**.

> Never commit `.env`, `.env.local`, or other environment files. They are ignored by Git.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Type-check and create a production build |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |

## Project structure

```text
api/
  contact.ts             Vercel serverless contact endpoint
public/
  blogs/                 Markdown posts + manifest.json
  cyber_punk.mp3         Demo music track (see Asset notes)
  resume.pdf             Downloadable resume
  profile.webp           Public profile image
src/
  assets/                Images used by the UI
  components/            Shell, navigation, players, loaders
  pages/                 Home, projects, blog, experience, contact
  App.tsx                Route setup
  index.css              Global Tailwind + theme styles
  main.tsx               React entry point
vercel.json              Vercel build + SPA/API rewrites
tailwind.config.js       Tailwind configuration
```

## Editing content

### Blog

Posts live in `public/blogs/`:

- Add a Markdown file, e.g. `public/blogs/my-post.md`.
- Add its metadata to `public/blogs/manifest.json` with `slug`, `title`, `date`, `tags`, and `excerpt`.
- The blog list and post pages fetch these files at runtime.

### Resume

Replace `public/resume.pdf` to update the “Download Resume” button.

### Music

The player reads its track list from `src/components/MusicPlayer.tsx`. Add future tracks to that array once you have licensed audio.

## Deployment

This project is set up for **Vercel**:

1. Import the repository into Vercel.
2. Build command: `npm run build`
3. Output directory: `dist`
4. Add `DISCORD_WEBHOOK_URL` to the project environment variables.
5. Deploy.

`vercel.json` handles the SPA fallback and API routing.

## Contributing

Issues and pull requests are welcome. If this project helped you, a star is appreciated — it helps others find it.

For larger changes, open an issue first so the approach can be discussed. Please keep the existing terminal/space visual language, and run `npm run build` and `npm run lint` before opening a PR.

```bash
git checkout -b feat/your-feature
npm install
npm run dev
npm run build && npm run lint
```

## Security

- Keep `.env.local` private and rotate the Discord webhook if it is ever exposed.
- The contact endpoint validates required fields but does not include authentication; keep rate limits in mind if you adapt it.
- Please report security issues privately rather than opening a public issue.

## License

The source code is licensed under the **MIT License** — see [LICENSE](./LICENSE).

Personal content in this repository (copy, profile photo, resume, project screenshots, and blog posts) remains © Rehan Chalana. If you fork this project, replace that content with your own.

### Asset notes

This repository contains visual and audio assets that are **not** covered by the MIT license:

- `public/cyber_punk.mp3` is a third-party, copyrighted music track included for the original demo. Replace it with a track you have the rights to before redistributing or deploying this project.
- The decorative artwork and project screenshots in `src/assets/` belong to the original portfolio. Confirm you have redistribution rights before reusing them.
- The GitHub contribution data is fetched from GitHub at runtime.

---

<div align="center">

Built with React, TypeScript, and a Linux terminal mindset.

</div>
