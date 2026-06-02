import { Suspense } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { Footer } from "@/components/Footer";
import { LoginClient } from "./LoginClient";

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <Suspense fallback={<div className="container mx-auto py-20">Loading sign in...</div>}>
        <LoginClient />
      </Suspense>
      <Footer />
    </main>
  );
}
