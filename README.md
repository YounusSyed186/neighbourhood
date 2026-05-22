# Neighbourhood Voice

Next.js App Router application for the Neighbourhood Voice local discovery platform.

## Structure

- `app/` - Routes, screens, components, data, hooks, assets, tests and global styles.
- `public/` - Static public files served from the site root.
- `supabase/` - Database migrations and backend platform setup.
- `docs/backend-next-steps.md` - Implementation order for the backend work after the Next.js migration.

## Environment

Copy `.env.example` to `.env.local` and fill in the project values before using Supabase-backed features:

```sh
cp .env.example .env.local
```

## Scripts

- `pnpm dev` - Start the Next.js development server on port `8080`.
- `pnpm build` - Create a production Next.js build.
- `pnpm lint` - Run ESLint.
- `pnpm test` - Run Vitest.

## Backend Status

- Next.js App Router migration is complete.
- Supabase schema, RLS and taxonomy seed migrations are present.
- Supabase browser, server and admin client helpers are available in `app/lib/supabase/`.
- Next implementation steps are tracked in `docs/backend-next-steps.md`.
