import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Neighbourhood Voice Events",
  description: "Clean events admin and public event discovery for The Neighbourhood Voice."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-body antialiased">{children}</body>
    </html>
  );
}
