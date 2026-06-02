import Link from "next/link";
import { Lock } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";

export default function UnauthorizedPage() {
  return (
    <main className="min-h-screen bg-background">
      <SiteHeader />
      <section className="container mx-auto py-20 text-center">
        <Lock className="mx-auto h-10 w-10 text-nv-red" />
        <h1 className="mt-5 font-display text-4xl">Admin access required</h1>
        <p className="mx-auto mt-3 max-w-md text-muted-foreground">
          Your account is signed in, but it is not listed in `ADMIN_EMAILS`.
        </p>
        <Link href="/events" className="nv-button mt-8">Back to events</Link>
      </section>
    </main>
  );
}
