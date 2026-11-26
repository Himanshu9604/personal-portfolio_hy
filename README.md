# Himanshu Yadav — Portfolio

Next.js 14 (App Router) + TypeScript, Three.js via React Three Fiber, and Framer Motion.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Before you publish

1. **Resume PDF:** copy your compiled resume into `public/` and name it `Himanshu_Yadav_Resume.pdf`.
   The "Resume" buttons link to it.
2. **Content:** everything (text, skills, projects, system design, awards) lives in `data/portfolio.ts`.
   Edit that one file to update the site.
3. **NetaData tech stack:** its chips currently show features (Search, Rankings, Public data).
   Replace them with the real tech you used.
4. **Hitachi name:** if your NDA does not allow naming the client, edit the GlobalLogic entry and the
   BMS project in `data/portfolio.ts`.

## Build

```bash
npm run build
npm start
```

Deploys as-is to Vercel or Netlify.

## Structure

- `app/` — layout, page and global styles (theme tokens at the top of `globals.css`)
- `components/NeuralScene.tsx` — the 3D neural-network hero (nodes, links, travelling signal pulses)
- `components/` — one file per section
- `data/portfolio.ts` — all content
