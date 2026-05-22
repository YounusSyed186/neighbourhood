import { useState } from "react";
import { z } from "zod";
import { Mail, MapPin, Send, MessageCircle } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .nonempty({ message: "Please enter your name" })
    .max(100, { message: "Name must be under 100 characters" }),
  email: z
    .string()
    .trim()
    .email({ message: "Please enter a valid email" })
    .max(255, { message: "Email must be under 255 characters" }),
  topic: z
    .string()
    .trim()
    .max(100, { message: "Topic must be under 100 characters" })
    .optional(),
  message: z
    .string()
    .trim()
    .nonempty({ message: "Please add a short message" })
    .max(1000, { message: "Message must be under 1000 characters" }),
});

type ContactErrors = Partial<Record<keyof z.infer<typeof contactSchema>, string>>;

export const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", topic: "", message: "" });
  const [errors, setErrors] = useState<ContactErrors>({});
  const [submitting, setSubmitting] = useState(false);

  const onChange = (k: keyof typeof form, v: string) => {
    setForm((f) => ({ ...f, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = contactSchema.safeParse(form);
    if (!result.success) {
      const fieldErrors: ContactErrors = {};
      result.error.issues.forEach((issue) => {
        const key = issue.path[0] as keyof ContactErrors;
        if (key && !fieldErrors[key]) fieldErrors[key] = issue.message;
      });
      setErrors(fieldErrors);
      return;
    }
    setSubmitting(true);
    // Frontend-only for now — would post to backend / edge function.
    setTimeout(() => {
      setSubmitting(false);
      setForm({ name: "", email: "", topic: "", message: "" });
      toast({
        title: "Message sent",
        description: "Thanks — we'll be in touch within a few days.",
      });
    }, 600);
  };

  const fieldClass = (hasError: boolean) =>
    `w-full bg-transparent border-b-2 ${
      hasError ? "border-nv-red" : "border-nv-ink/20 focus:border-nv-ink"
    } py-3 text-base text-nv-ink placeholder:text-nv-ink/40 focus:outline-none transition-colors`;

  return (
    <section id="contact" className="relative py-24 sm:py-32 bg-nv-paper scroll-mt-24">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: copy */}
          <div className="lg:col-span-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-nv-red">Get in touch</p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl md:text-6xl tracking-tight leading-[0.95] text-balance text-nv-ink">
              Say hello to your <span className="font-script text-nv-red">neighbours</span>.
            </h2>
            <p className="mt-5 text-nv-ink/70 text-lg max-w-md text-pretty">
              List a business, pitch a story, advertise in the magazine, or just send some local love.
              We read everything.
            </p>

            <ul className="mt-10 space-y-5">
              <li className="flex items-start gap-4">
                <span className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-full bg-nv-ink text-nv-paper">
                  <Mail className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-nv-ink/50">Email</p>
                  <p className="mt-0.5 text-nv-ink">hello@neighbourhoodvoice.com.au</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-full bg-nv-ink text-nv-paper">
                  <MessageCircle className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-nv-ink/50">Editorial</p>
                  <p className="mt-0.5 text-nv-ink">stories@neighbourhoodvoice.com.au</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-full bg-nv-ink text-nv-paper">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-nv-ink/50">Based in</p>
                  <p className="mt-0.5 text-nv-ink">Little Bay, Sydney</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Right: form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={onSubmit}
              noValidate
              className="bg-nv-ink text-nv-paper rounded-3xl p-8 sm:p-10 shadow-lift"
            >
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="c-name" className="block text-[11px] font-bold uppercase tracking-[0.22em] text-nv-paper/60 mb-1">
                    Name
                  </label>
                  <input
                    id="c-name"
                    type="text"
                    value={form.name}
                    maxLength={100}
                    onChange={(e) => onChange("name", e.target.value)}
                    placeholder="Jane Smith"
                    className={`w-full bg-transparent border-b-2 ${
                      errors.name ? "border-nv-red-bright" : "border-nv-paper/20 focus:border-nv-paper"
                    } py-3 text-base text-nv-paper placeholder:text-nv-paper/30 focus:outline-none transition-colors`}
                  />
                  {errors.name && <p className="mt-1.5 text-xs text-nv-red-bright">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="c-email" className="block text-[11px] font-bold uppercase tracking-[0.22em] text-nv-paper/60 mb-1">
                    Email
                  </label>
                  <input
                    id="c-email"
                    type="email"
                    value={form.email}
                    maxLength={255}
                    onChange={(e) => onChange("email", e.target.value)}
                    placeholder="you@example.com"
                    className={`w-full bg-transparent border-b-2 ${
                      errors.email ? "border-nv-red-bright" : "border-nv-paper/20 focus:border-nv-paper"
                    } py-3 text-base text-nv-paper placeholder:text-nv-paper/30 focus:outline-none transition-colors`}
                  />
                  {errors.email && <p className="mt-1.5 text-xs text-nv-red-bright">{errors.email}</p>}
                </div>
              </div>

              <div className="mt-6">
                <label htmlFor="c-topic" className="block text-[11px] font-bold uppercase tracking-[0.22em] text-nv-paper/60 mb-1">
                  What's it about?
                </label>
                <input
                  id="c-topic"
                  type="text"
                  value={form.topic}
                  maxLength={100}
                  onChange={(e) => onChange("topic", e.target.value)}
                  placeholder="Advertising, listing, story pitch…"
                  className={`w-full bg-transparent border-b-2 ${
                    errors.topic ? "border-nv-red-bright" : "border-nv-paper/20 focus:border-nv-paper"
                  } py-3 text-base text-nv-paper placeholder:text-nv-paper/30 focus:outline-none transition-colors`}
                />
                {errors.topic && <p className="mt-1.5 text-xs text-nv-red-bright">{errors.topic}</p>}
              </div>

              <div className="mt-6">
                <label htmlFor="c-message" className="block text-[11px] font-bold uppercase tracking-[0.22em] text-nv-paper/60 mb-1">
                  Message
                </label>
                <textarea
                  id="c-message"
                  rows={5}
                  value={form.message}
                  maxLength={1000}
                  onChange={(e) => onChange("message", e.target.value)}
                  placeholder="Tell us a bit about what you'd like to do…"
                  className={`w-full bg-transparent border-b-2 ${
                    errors.message ? "border-nv-red-bright" : "border-nv-paper/20 focus:border-nv-paper"
                  } py-3 text-base text-nv-paper placeholder:text-nv-paper/30 focus:outline-none transition-colors resize-none`}
                />
                <div className="mt-1.5 flex justify-between items-center">
                  {errors.message ? (
                    <p className="text-xs text-nv-red-bright">{errors.message}</p>
                  ) : (
                    <span />
                  )}
                  <p className="text-[11px] text-nv-paper/40">{form.message.length}/1000</p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-nv-paper/50 max-w-xs">
                  We'll only use your details to reply. No spam, ever.
                </p>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 bg-nv-red-bright text-nv-paper px-7 py-3.5 text-sm font-bold uppercase tracking-wider hover:bg-nv-red transition-colors disabled:opacity-60"
                >
                  {submitting ? "Sending…" : "Send message"} <Send className="h-4 w-4" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
