# Sridhar Naik VS — Portfolio

A production-focused portfolio for a Full Stack & AI Software Engineer. Built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, React Router, Lucide and React Flow.

## Development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

The contact form uses a validated `mailto:` fallback and does not send data to a server. Project diagrams are explicitly presented as conceptual representations. The AI playground uses deterministic local sample data and requires no API key.

An optional LinkedIn URL can be configured with `VITE_LINKEDIN_URL`. The link remains hidden when this variable is empty.

For static hosting, configure all unknown routes to serve `index.html` so the project case-study URLs work on refresh.

## Deploy

Import the repository into Vercel and use the Vite defaults (`npm run build`, output directory `dist`). The included rewrite configuration supports direct navigation to case-study routes. Netlify or another static host works with the same build command when it is configured to rewrite unknown paths to `/index.html`.
