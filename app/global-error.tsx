"use client";

import { useEffect } from "react";
import posthog from "posthog-js";
import { isPostHogEnabled } from "@/lib/posthog";

type GlobalErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function GlobalError({ error, reset }: GlobalErrorProps) {
  useEffect(() => {
    if (!isPostHogEnabled()) return;
    posthog.captureException(error);
  }, [error]);

  return (
    <html lang="en">
      <body>
        <main className="flex min-h-screen items-center justify-center bg-background px-6 py-16 text-foreground">
          <section className="w-full max-w-lg rounded-lg border border-border bg-card p-6 shadow-lift">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-nv-red">
              Application error
            </p>
            <h1 className="mt-3 font-display text-4xl leading-none tracking-tight">
              The app hit a top-level error.
            </h1>
            <p className="mt-4 text-sm leading-6 text-muted-foreground">
              You can try loading the page again.
            </p>
            <button
              type="button"
              onClick={reset}
              className="mt-6 inline-flex h-10 items-center justify-center rounded-md bg-nv-red px-4 text-sm font-bold text-nv-paper shadow-soft transition-transform hover:-translate-y-0.5"
            >
              Try again
            </button>
          </section>
        </main>
      </body>
    </html>
  );
}
