# V Augustin Prabakar — Portfolio

A production-ready single-page portfolio built with React 18, Vite, Tailwind CSS v3, Framer Motion, and Lucide React.

## Original Setup Command

```bash
npm create vite@latest augustin-portfolio -- --template react
cd augustin-portfolio
npm install framer-motion lucide-react
npx tailwindcss init -p
```

## Run Locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Deploy To Vercel

```bash
npx vercel --prod
```

Expected output: a live URL like `https://augustin-portfolio.vercel.app`.

## Notes

- `public/og-image.png` is referenced for social previews; add your final Open Graph image there before deployment.
- GitHub repository stats are fetched live and silently fall back to static project data if the GitHub API is unavailable or rate-limited.
