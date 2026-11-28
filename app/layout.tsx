import type { Metadata, Viewport } from "next";
import "./globals.css";
import { profile } from "@/content/data";

const siteUrl = "https://mubarak-olalekan.vercel.app";
const description = `${profile.role} in Nigeria. ${profile.intro}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${profile.name}, ${profile.role}`,
    template: `%s | ${profile.name}`,
  },
  description,
  openGraph: {
    type: "website",
    url: siteUrl,
    title: `${profile.name}, ${profile.role}`,
    description,
    siteName: profile.name,
  },
  twitter: {
    card: "summary",
    title: `${profile.name}, ${profile.role}`,
    description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#f3f5f0",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
