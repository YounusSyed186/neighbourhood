import { Suspense } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { Footer } from "@/components/Footer";
import { SignupClient } from "./SignupClient";

export default function SignupPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <Suspense fallback={<div className="container mx-auto py-20">Loading sign up...</div>}>
        <SignupClient />
      </Suspense>
      <Footer />
    </main>
  );
}
