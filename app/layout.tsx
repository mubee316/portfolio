import type { Metadata, Viewport } from "next";
import "./globals.css";
import { profile, siteUrl } from "@/content/data";
const description = profile.intro;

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
    card: "summary_large_image",
    title: `${profile.name}, ${profile.role}`,
    description,
  },
  alternates: { canonical: "/" },
  authors: [{ name: profile.name, url: siteUrl }],
  keywords: [
    "Mubarak Olalekan",
    "Mubarak Olalekan software engineer",
    "Mubarak Olalekan frontend developer",
    "React developer Nigeria",
    "Next.js developer Nigeria",
  ],
  robots: { index: true, follow: true },
  verification: { google: "ZibhiwvNZRc9_9vUCkmnsLeD5it3XhMcq-olnHHPeoY" },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  alternateName: ["Mubarak Olalekan Aboloreoluwa", "M.O.L"],
  url: siteUrl,
  image: `${siteUrl}/opengraph-image.png`,
  jobTitle: profile.role,
  email: `mailto:${profile.email}`,
  telephone: "+2349046220634",
  address: { "@type": "PostalAddress", addressCountry: "NG" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Ladoke Akintola University of Technology (LAUTECH)" },
  knowsAbout: ["React", "Next.js", "TypeScript", "Node.js", "Firebase", "Paystack", "Web security"],
  sameAs: [profile.github, profile.linkedin],
};

// Tells Google the site's name, so results show "Mubarak Olalekan" instead of "Vercel".
const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: profile.name,
  alternateName: ["Mubarak Olalekan Portfolio", "M.O.L"],
  url: `${siteUrl}/`,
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify([websiteJsonLd, personJsonLd]) }}
        />
        {children}
      </body>
    </html>
  );
}
