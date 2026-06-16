# Aniket Kumar — Portfolio

Personal portfolio for [threatthriver](https://github.com/threatthriver). Built with Vite, React 19, TanStack Router/Query, and Tailwind. Design: editorial Swiss with brutalist accents.

## Stack

- **Vite 6** + **React 19** + **TypeScript 5.7**
- **TanStack Router** — file-based routing
- **TanStack Query** — server state
- **Tailwind CSS 3** + custom design tokens (cream + ink)
- **Framer Motion** — animations (parallax, magnetic, scramble, page transitions, custom cursor)
- **Zustand** — global state
- **React Hook Form** + **Zod** — forms
- **lucide-react** — icons
- **Sonner** — toasts

## Scripts

```bash
pnpm dev        # dev server
pnpm build      # typecheck + production build
pnpm preview    # preview the production build
pnpm typecheck  # tsc -b --noEmit
pnpm lint       # eslint
```

## Deploy

Hosted on Vercel at **aniket.vercel.app**. Every push to `main` auto-deploys.

## Layout

```
src/
  components/
    effects/      # grain, cursor, scroll-progress, scramble, magnetic, marquee, page-transition, section-reveal, count-up
    sections/     # hero, currently, about, tech-stack, projects-preview, contact-cta, project-card, social-links
    ui/           # button, card, badge
    footer.tsx
  data/           # profile.ts, projects.ts (real data from github.com/threatthriver)
  routes/         # __root.tsx, index.tsx, projects.tsx, contact.tsx
  store/          # zustand
  lib/            # cn, axios client (unused, kept for future)
  index.css
  main.tsx
```
