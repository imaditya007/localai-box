# LocalAI Box — Website

Marketing website and waitlist for LocalAI Box, a plug-and-play private AI infrastructure product for Indian businesses.

## Quick Start

```bash
git clone <repo>
cd localai-box
npm install
npm run dev
```

Open http://localhost:3000

## Deploy

```bash
npx vercel
```

## Tech Stack
- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS v4
- SQLite (better-sqlite3)
- Vercel deployment

## Waitlist Data
Signups are stored in `data/waitlist.db` (SQLite). For production, swap to Supabase or Postgres.

To view signups:
```bash
sqlite3 data/waitlist.db "SELECT * FROM waitlist ORDER BY created_at DESC;"
```
