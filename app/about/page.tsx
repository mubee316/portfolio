import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { profile } from "@/content/data";

export const metadata: Metadata = {
  title: "About",
  alternates: { canonical: "/about" },
  description:
    "Software engineer from Nigeria with a cybersecurity background. How I got here, what I care about, and what I do outside work.",
};

const facts = [
  { k: "Based in", v: "Nigeria, working remotely (UTC+1)" },
  { k: "Works with", v: "React, Next.js, TypeScript, Node.js, Firebase" },
  { k: "Studying", v: "B.Tech Cyber Security, LAUTECH (graduating 2027)" },
  { k: "Certified", v: "ISC2 Certified in Cybersecurity (CC)" },
];

export default function AboutPage() {
  return (
    <>
      <Nav />
      <main id="main" className="mx-auto max-w-6xl px-5 pb-24 pt-14 sm:px-8 sm:pt-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-7">
            <h1 className="font-display text-5xl font-bold leading-[1.02] tracking-[-0.03em] sm:text-6xl">
              About me
            </h1>
            <div className="mt-10 max-w-[64ch] space-y-6 text-lg leading-[1.75] text-ink-2">
              <p>
                I&apos;m Mubarak Olalekan, a software engineer from Nigeria. I learned frontend
                development at AltSchool Africa in 2023, then joined VibesMeet as an intern and
                moved to full time on their frontend team, building the feed, stories and sign-in
                for a production social app.
              </p>
              <p>
                Since then I&apos;ve worked on contract for Crystalveey, Chanor and now CheckEdgar,
                and built WorkLink, an artisan marketplace, on my own from frontend to backend.
                Most of that work sits where products are most fragile: payments with Paystack and
                Interswitch, sign-in flows, and the data behind them.
              </p>
              <p>
                That focus comes from my other background. I&apos;m studying Cyber Security at
                LAUTECH, I hold the ISC2 CC certification, and my industrial training was in a
                security operations role at a Lagos State government facility. So when I build a
                feature, I also check who can reach it, what the database rules allow, and where
                the secrets live. On one contract that meant cleaning leaked keys out of git
                history and patching a known Next.js security flaw.
              </p>
              <p>
                When my Crystalveey contract ended, I left a full handover document so the next
                engineer didn&apos;t start from zero.
              </p>
              <p>
                Outside work I play football and support Manchester United. I put
                the same effort into myself: building discipline and working to improve in every
                part of my journey, on and off the pitch. And I keep building side projects, like a
                multiplayer version of the Name, Place, Animal, Food game we played in school.
              </p>
            </div>
          </div>

          <aside className="md:col-span-5 md:pt-24">
            <div className="rounded-2xl border border-rule bg-[#fbfcfa] p-6 sm:p-8 md:sticky md:top-28">
              <dl className="space-y-5">
                {facts.map((f) => (
                  <div key={f.k}>
                    <dt className="text-sm text-muted">{f.k}</dt>
                    <dd className="mt-0.5 font-medium">{f.v}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="rounded-full bg-green px-5 py-2.5 font-medium text-paper hover:bg-green-deep"
                >
                  Email me
                </a>
                <a
                  href={profile.resume}
                  className="rounded-full border border-ink px-5 py-2.5 font-medium hover:bg-ink hover:text-paper"
                >
                  Résumé
                </a>
              </div>
            </div>
          </aside>
        </div>

        <p className="mt-20">
          <Link href="/#work" className="font-medium text-green underline underline-offset-4 hover:text-green-deep">
            See the work
          </Link>
        </p>
      </main>
      <Footer />
    </>
  );
}
