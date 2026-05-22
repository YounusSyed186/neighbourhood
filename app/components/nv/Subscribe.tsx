import { useState } from "react";
import { z } from "zod";
import { Mail, Sparkles } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const emailSchema = z
  .string()
  .trim()
  .email({ message: "Please enter a valid email" })
  .max(255, { message: "Email must be under 255 characters" });

export const Subscribe = () => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = emailSchema.safeParse(email);
    if (!result.success) {
      setError(result.error.issues[0]?.message ?? "Invalid email");
      return;
    }
    setError(null);
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setEmail("");
      toast({
        title: "You're on the list",
        description: "The next edition will land in your inbox.",
      });
    }, 500);
  };

  return (
    <section id="subscribe" className="relative py-20 sm:py-28 bg-nv-ink text-nv-paper overflow-hidden scroll-mt-24">
      {/* decorative red glow */}
      <div
        aria-hidden
        className="absolute -top-32 left-1/2 -translate-x-1/2 h-[420px] w-[420px] rounded-full bg-nv-red-bright/30 blur-[120px]"
      />
      <div className="container mx-auto relative">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-nv-paper/10 border border-nv-paper/15 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-nv-paper/80">
            <Sparkles className="h-3.5 w-3.5 text-nv-red-bright" /> Free monthly edition
          </div>
          <h2 className="mt-6 font-display text-4xl sm:text-5xl md:text-6xl tracking-tight leading-[0.95] text-balance">
            Don't miss the next <span className="text-nv-red-bright">edition</span>.
          </h2>
          <p className="mt-5 text-nv-paper/70 text-lg max-w-xl mx-auto text-pretty">
            One email a month. New openings, the best events, deals, and a fresh issue of the magazine.
          </p>

          <form
            onSubmit={onSubmit}
            noValidate
            className="mt-10 max-w-lg mx-auto"
          >
            <div
              className={`flex items-center gap-2 rounded-full bg-nv-paper/10 border ${
                error ? "border-nv-red-bright" : "border-nv-paper/20"
              } px-4 py-2 transition-colors`}
            >
              <Mail className="h-4 w-4 text-nv-paper/60 ml-1" />
              <input
                type="email"
                value={email}
                maxLength={255}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="you@example.com"
                aria-label="Email address"
                className="flex-1 bg-transparent text-sm text-nv-paper placeholder:text-nv-paper/40 focus:outline-none py-2"
              />
              <button
                type="submit"
                disabled={submitting}
                className="rounded-full bg-nv-red-bright text-nv-paper px-6 py-2.5 text-sm font-bold uppercase tracking-wider hover:bg-nv-red transition-colors disabled:opacity-60"
              >
                {submitting ? "…" : "Subscribe"}
              </button>
            </div>
            {error && <p className="mt-3 text-xs text-nv-red-bright">{error}</p>}
            <p className="mt-4 text-[11px] text-nv-paper/40 uppercase tracking-wider">
              No spam. Unsubscribe any time.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};
