import type { Metadata } from "next";
import { Providers } from "./providers";
import "@/globals.css";

const description =
  "Tradies, eats, parties, property, markets, deals, events and more - everything local in Sydney, in one place.";

export const metadata: Metadata = {
  title: {
    default: "Neighbourhood Voice - Sydney's Local Community Hub",
    template: "%s | Neighbourhood Voice",
  },
  description,
  authors: [{ name: "Neighbourhood Voice" }],
  openGraph: {
    title: "Neighbourhood Voice - Sydney's Local Community Hub",
    description,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Neighbourhood Voice - Sydney's Local Community Hub",
    description,
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Archivo+Black&family=Archivo:wght@400;500;600;700;800;900&family=Caveat:wght@500;600;700&family=Inter:wght@300;400;500;600;700&display=swap"
        />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
