# Bandha'L Business website

Website for Bandha'L Business, a multi-service company in Bangui, Central African Republic, working in construction, IT equipment, web development, digital marketing and general trade. The site is in French.

## Features

- Public pages for the company, its business areas and its completed projects
- Sign-in area for adding and editing projects
- Block-based content editor with headings, lists, quotes, images and links
- Contact form with validation, email delivery, a honeypot field and rate limiting
- WhatsApp contact button

## Tech stack

- **Framework:** Next.js 16, React 19, TypeScript
- **Styling:** Tailwind CSS 4
- **Backend:** Supabase
- **Editor:** Editor.js
- **Email and validation:** Resend, Zod

## Getting started

```bash
git clone https://github.com/Salvadorcpu/Bandha-l-site-web.git
cd Bandha-l-site-web
npm install
```

Create a `.env.local` file with your own keys:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
RESEND_API_KEY=
```

Then start the development server:

```bash
npm run dev
```

Open http://localhost:3000.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Creates a production build |
| `npm run lint` | Runs ESLint |
| `npm run typecheck` | Checks the TypeScript types |
