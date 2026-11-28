import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { note, profile } from "@/content/data";

export const metadata: Metadata = {
  title: note.title,
  description: note.summary,
  alternates: { canonical: `/notes/${note.slug}` },
};

export default function NotePage() {
  return (
    <>
      <Nav />
      <main id="main" className="mx-auto max-w-3xl px-5 pb-24 pt-14 sm:px-8 sm:pt-20">
        <Link href="/#notes" className="text-muted underline underline-offset-4 hover:text-green">
          Back to notes
        </Link>
        <p className="mt-10 text-muted">{note.date}</p>
        <h1 className="mt-2 font-display text-4xl font-bold leading-[1.05] tracking-[-0.02em] sm:text-5xl">
          {note.title}
        </h1>
        <p className="mt-6 text-xl text-ink-2">{note.summary}</p>

        <article className="prose-note mt-10 max-w-[68ch] border-t border-rule pt-4 text-[1.075rem] leading-[1.75]">
          <p>
            On a previous contract I took over six live sites as the only frontend engineer: travel
            booking, e-commerce and a charity, all on Next.js, Firebase and Vercel. Alongside the
            feature work, I found and fixed three problems that could hurt users or the
            business.
          </p>

          <h2>1. API keys committed to git history</h2>
          <p>
            Live credentials had been committed to the repository at some point. Deleting the file
            in a new commit doesn&apos;t help, because anyone with the repo can still read the old
            commits.
          </p>
          <p>
            The order matters here. I rotated every exposed key first, so the leaked values stopped
            working, and only then scrubbed them from the history. Scrubbing first feels tidier,
            but until the keys are rotated, every existing clone still holds working credentials.
          </p>

          <h2>2. Database and storage rules that trusted the client</h2>
          <p>
            With Firebase, the security rules are your backend. If the rules allow a write, any
            user can make it straight from the browser console, whatever your UI allows. I
            rewrote the Firestore and Storage rules to least privilege: signed-in users can only
            reach their own records, and anything sensitive is denied unless a rule explicitly
            allows it.
          </p>

          <h2>3. A known Next.js middleware bypass</h2>
          <p>
            The sites ran a Next.js version affected by{" "}
            <code>CVE-2025-29927</code>. A request carrying a crafted internal header could skip
            middleware entirely, which matters for any app that checks authentication there. I
            upgraded to a patched release.
          </p>

          <h2>What I took from it</h2>
          <ul>
            <li>Rotate before you scrub. A leaked key is leaked until it stops working.</li>
            <li>
              On Firebase, review the rules before the UI. They decide what users can actually do.
            </li>
            <li>
              Check framework security advisories when you inherit a project. They&apos;re the
              cheapest wins available.
            </li>
            <li>
              Write it down. I finished the contract with a handover document so the next engineer
              doesn&apos;t start from zero.
            </li>
          </ul>
        </article>

        <div className="mt-16 rounded-xl border border-rule bg-paper-2/60 p-6 sm:p-8">
          <p className="font-display text-xl font-bold tracking-tight">
            Need someone who checks the boring, dangerous parts?
          </p>
          <a
            href={`mailto:${profile.email}`}
            className="mt-3 inline-block font-medium text-green underline underline-offset-4"
          >
            {profile.email}
          </a>
        </div>
      </main>
      <Footer />
    </>
  );
}
