# Rehan Chalana — Portfolio

A space-themed, terminal-inspired developer portfolio built with React, TypeScript, Vite, and Tailwind CSS. It presents a desktop-like dashboard with projects, writing, experience, contact, GitHub activity, and a draggable music player.

**Live site:** [rehan-chalana.vercel.app](https://rehan-chalana.vercel.app)

## Screenshots

<table>
  <tr>
    <td><img src="docs/screenshots/desktop.jpg" alt="Desktop dashboard" width="760" /></td>
    <td><img src="docs/screenshots/mobile.jpg" alt="Mobile portfolio" width="220" /></td>
  </tr>
</table>

## Features

- Responsive terminal/space dashboard with container-query layouts
- Project showcase, experience timeline, and markdown blog
- Contact form backed by a Vercel serverless function and Discord webhook
- GitHub contribution heatmap that adapts to the available card width
- Draggable, collapsible terminal-style music player
- Route-level code splitting, page transitions, and a space-themed background

## Tech stack

- **Framework:** React 19 + TypeScript
- **Build:** Vite 8
- **Styling:** Tailwind CSS 3.4 + `@tailwindcss/container-queries`
- **Routing:** React Router 7
- **Content:** React Markdown, remark-gfm, rehype-raw
- **UI:** react-icons, tech-stack-icons, react-github-calendar
- **Backend:** Vercel serverless function (`api/contact.ts`)
- **Analytics:** Vercel Analytics

## Getting started

### Requirements

- Node.js `^20.19.0` or `>=22.12.0`
- npm

### Run locally

```bash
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

## Content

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

## License

The source code is licensed under the **MIT License** — see [LICENSE](./LICENSE).

Personal content in this repository (copy, profile photo, resume, project screenshots, and blog posts) remains © Rehan Chalana. If you fork this project, replace that content with your own.

### Asset notes

This repository contains visual and audio assets that are **not** covered by the MIT license:

- `public/cyber_punk.mp3` is a third-party, copyrighted music track included for the original demo. Replace it with a track you have the rights to before redistributing or deploying this project.
- The decorative artwork and project screenshots in `src/assets/` belong to the original portfolio. Confirm you have redistribution rights before reusing them.
- The GitHub contribution data is fetched from GitHub at runtime.

## Contributing

Issues and pull requests are welcome. For larger changes, open an issue first so the approach can be discussed. Please keep the existing terminal/space visual language and run `npm run build` and `npm run lint` before opening a PR.

## Security

- Keep `.env.local` private and rotate the Discord webhook if it is ever exposed.
- The contact endpoint validates required fields but does not include authentication; keep rate limits in mind if you adapt it.
