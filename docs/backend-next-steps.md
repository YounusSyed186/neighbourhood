# Backend Next Steps

The Next.js migration and the first Supabase migrations are in place. The next work should move the app from static local data toward the backend blueprint.

## 1. Configure Runtime Env

1. Copy `.env.example` to `.env.local`.
2. Fill in the Supabase project URL, anon key and service role key.
3. Keep service keys server-only. Never expose `SUPABASE_SERVICE_ROLE_KEY`, `RESEND_API_KEY`, `CLOUDINARY_API_SECRET`, `GEMINI_API_KEY`, `GROQ_API_KEY` or `CRON_SECRET` to browser code.

## 2. Apply Supabase Foundation

Run the migrations in order:

```sh
supabase db push
```

For local development, start Supabase first, then run the app:

```sh
supabase start
pnpm dev
```

## 3. Wire Public Reads

Use the new helpers in `app/lib/supabase/` to move public pages from local seed files to Supabase reads:

- Categories and suburbs first.
- Approved merchants next.
- Published magazine editions and articles after that.

## 4. Build Phase 1 Backend Workflows

The blueprint's next Phase 1 items after migration/schema are:

- Supabase Auth with Google/Facebook OAuth.
- Admin protection and role checks.
- Merchant approval workflow.
- Suburb intelligence management.
- Excel import pipeline for merchants, suburbs, articles, events, offers and semantic tags.
- Article publishing and SEO metadata from database rows.

## 5. Then Discovery

After the first admin/data loop works, build search and discovery:

- Full-text search over merchants, articles and events.
- Semantic tag filters.
- Embeddings using Gemini via `GEMINI_EMBEDDING_MODEL`.
- LLM enrichment and content assistance using Groq via `GROQ_LLM_MODEL`.
- Analytics inserts into `interaction_events` and `search_events`.

## 6. AI Provider Contract

- Gemini is the embedding provider.
- Groq is the LLM provider.
- Default embedding model is `gemini-embedding-2`.
- Current database embedding columns are `vector(1536)`, so keep `GEMINI_EMBEDDING_DIMENSIONS=1536` unless you also add a migration to change every embedding column and HNSW index.
- Server helpers live in `app/lib/ai/providers.ts`.
