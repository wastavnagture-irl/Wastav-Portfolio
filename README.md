# Wastav Nagture — Developer Portfolio

A responsive Vite + React portfolio with an animated AI-agent cursor layer, 2.5D portrait hero, interactive live project previews, GitHub repository sync, technology marquee, and contact section.

## Run locally

**Windows:** double-click `START-WINDOWS.bat`.

**Terminal / VS Code:**

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

The production site is written to `dist/`.

## Personalize before deployment

Edit `src/config.js`:

- Set `CONTACT_EMAIL` to the email address you want the one-click copy control to copy.
- The official LinkedIn profile is already configured in `src/config.js`.
- Set `CONTACT_EMAIL` only when you want to add an email contact channel.

No email address is invented or displayed. The official LinkedIn and GitHub links are wired into the navigation, hero, repository vault, project source footers, and final contact section.

## GitHub repository archive

The archive fetches public repositories from the GitHub REST API at runtime. It merges the results with a small local project cache, then matches deployed URLs for the known portfolio projects. The Agentic AI Command Center repository link is resolved dynamically from repository names containing `agentic` / `ai` / `command-center`, with the GitHub profile repository list as fallback.

## Portrait

Your uploaded profile portrait is included at `public/profile.png` and displayed in the hero section.

## Deploy

Deploy the folder to Vercel, Netlify, or any static hosting provider that supports Vite. Build command: `npm run build`. Output directory: `dist`.
