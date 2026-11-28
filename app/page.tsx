import Link from "next/link";
import Image from "next/image";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Logo from "@/components/Logo";
import {
  profile,
  projects,
  experience,
  education,
  skills,
  faq,
  note,
} from "@/content/data";

function Section({
  id,
  title,
  aside,
  children,
}: {
  id: string;
  title: string;
  aside?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-rule">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-12 md:py-24">
        <div className="md:col-span-4">
          <div className="md:sticky md:top-28">
            <h2
              id={`${id}-title`}
              className="font-display text-3xl font-bold tracking-tight sm:text-4xl"
            >
              {title}
            </h2>
            {aside && <p className="mt-3 max-w-xs text-muted">{aside}</p>}
          </div>
        </div>
        <div className="md:col-span-8">{children}</div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        {/* Hero */}
        <section className="mx-auto max-w-6xl px-5 pb-20 pt-16 sm:px-8 sm:pt-24 md:pb-28">
          <p className="settle text-ink-2" style={{ animationDelay: "0ms" }}>
            {profile.name}, {profile.role.toLowerCase()}
          </p>
          <h1
            className="settle mt-5 max-w-5xl font-display text-[2.6rem] font-bold leading-[1.02] tracking-[-0.03em] sm:text-6xl md:text-[5.25rem]"
            style={{ animationDelay: "90ms" }}
          >
            {profile.headline}
          </h1>
          <p
            className="settle mt-8 max-w-2xl text-lg text-ink-2 sm:text-xl"
            style={{ animationDelay: "180ms" }}
          >
            {profile.intro}
          </p>
          <div
            className="settle mt-10 flex flex-wrap items-center gap-3"
            style={{ animationDelay: "260ms" }}
          >
            <a
              href={`mailto:${profile.email}`}
              className="rounded-full bg-green px-6 py-3 font-medium text-paper hover:bg-green-deep"
            >
              Email me
            </a>
            <a
              href={profile.resume}
              className="rounded-full border border-ink px-6 py-3 font-medium hover:bg-ink hover:text-paper"
            >
              Download résumé
            </a>
            <Link href="#work" className="px-1 py-3 font-medium underline underline-offset-4 hover:text-green">
              See my work
            </Link>
          </div>
          <div
            className="settle mt-14 flex items-start gap-3 border-l-2 border-green pl-4 text-ink-2"
            style={{ animationDelay: "340ms" }}
          >
            <p>
              {profile.status}
              <br />
              <span className="text-muted">{profile.location}</span>
            </p>
          </div>
        </section>

        {/* Work */}
        <Section
          id="work"
          title="Selected work"
          aside="Products I've built or own the frontend for, and what I did on each."
        >
          <ol className="stack">
            {projects.map((p, i) => (
              <li
                key={p.name}
                className="stack-card"
                style={{ "--i": i } as React.CSSProperties}
              >
                <article className="rounded-2xl border border-rule bg-[#fbfcfa] p-6 shadow-[0_-12px_32px_-16px_rgba(19,32,26,0.18)] sm:p-8">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                    <h3 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
                      {p.name}
                    </h3>
                    <p className="text-muted">{p.years}</p>
                  </div>
                  <p className="mt-1 text-ink-2">{p.kind}</p>

                  {p.image && (
                    <Image
                      src={p.image}
                      alt={`${p.name} screenshot`}
                      width={1600}
                      height={1000}
                      className="mt-6 rounded-lg border border-rule"
                    />
                  )}

                  <p className="mt-5 max-w-2xl">{p.summary}</p>

                  <h4 className="mt-6 font-semibold">What I built</h4>
                  <ul className="mt-2 max-w-2xl space-y-2">
                    {p.built.map((b) => (
                      <li key={b} className="relative pl-5 text-ink-2">
                        <span
                          aria-hidden
                          className="absolute left-0 top-[0.7em] h-1.5 w-1.5 rounded-full bg-green"
                        />
                        {b}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                    <ul className="flex flex-wrap gap-2" aria-label="Stack">
                      {p.stack.map((s) => (
                        <li
                          key={s}
                          className="rounded-full bg-paper-2 px-3 py-1 text-sm text-ink-2"
                        >
                          {s}
                        </li>
                      ))}
                    </ul>
                    {p.url && (
                      <a
                        href={p.url}
                        target="_blank"
                        rel="noreferrer"
                        className="font-medium text-green underline underline-offset-4 hover:text-green-deep"
                      >
                        {p.urlLabel ?? "Visit"}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    )}
                  </div>
                </article>
              </li>
            ))}
          </ol>
        </Section>

        {/* Experience */}
        <Section id="experience" title="Experience">
          <ol className="space-y-10">
            {experience.map((r) => (
              <li key={r.company} className="grid gap-2 sm:grid-cols-[11rem_1fr] sm:gap-6">
                <p className="text-muted sm:pt-1">{r.dates}</p>
                <div>
                  <h3 className="font-display text-xl font-bold tracking-tight">
                    {r.company}
                    {r.current && (
                      <span className="ml-3 rounded-full bg-green/10 px-2.5 py-0.5 align-middle font-sans text-sm font-medium text-green">
                        Current
                      </span>
                    )}
                  </h3>
                  <p className="text-ink-2">{r.title}</p>
                  <p className="mt-3 max-w-2xl">{r.summary}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-16 grid gap-10 sm:grid-cols-2">
            <div>
              <h3 className="font-display text-xl font-bold tracking-tight">Skills</h3>
              <dl className="mt-4 space-y-3">
                {skills.map((s) => (
                  <div key={s.group}>
                    <dt className="font-semibold">{s.group}</dt>
                    <dd className="text-ink-2">{s.items}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div>
              <h3 className="font-display text-xl font-bold tracking-tight">Education</h3>
              <ul className="mt-4 space-y-3 text-ink-2">
                {education.map((e) => (
                  <li key={e}>{e}</li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        {/* Notes */}
        <Section id="notes" title="Engineering notes" aside="Write-ups on problems I've solved in production.">
          <Link
            href={`/notes/${note.slug}`}
            className="group block rounded-xl border border-rule bg-paper-2/60 p-6 hover:border-green sm:p-8"
          >
            <p className="text-muted">{note.date}</p>
            <h3 className="mt-2 font-display text-2xl font-bold tracking-tight group-hover:text-green sm:text-3xl">
              {note.title}
            </h3>
            <p className="mt-3 max-w-2xl text-ink-2">{note.summary}</p>
            <p className="mt-5 font-medium text-green underline underline-offset-4">Read the note</p>
          </Link>
        </Section>

        {/* Working with me */}
        <Section id="working" title="Working with me">
          <dl className="divide-y divide-rule">
            {faq.map((f) => (
              <div key={f.q} className="py-6 first:pt-0">
                <dt className="font-display text-xl font-bold tracking-tight">{f.q}</dt>
                <dd className="mt-2 max-w-2xl text-ink-2">{f.a}</dd>
              </div>
            ))}
          </dl>
        </Section>

        {/* Contact */}
        <section id="contact" aria-labelledby="contact-title" className="bg-ink text-paper">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
            <Logo className="mb-10 h-12 w-auto [--logo-accent:#3fbf8a]" title="" />
            <h2 id="contact-title" className="font-display text-4xl font-bold tracking-tight sm:text-6xl">
              Building something?
            </h2>
            <p className="mt-5 max-w-xl text-lg text-paper/75">
              Tell me what you're working on. Email is the fastest way to reach me.
            </p>
            <a
              href={`mailto:${profile.email}`}
              className="mt-10 inline-block break-all font-display text-2xl font-semibold underline decoration-green decoration-4 underline-offset-8 hover:text-[#9fd8bf] sm:text-4xl"
            >
              {profile.email}
            </a>
            <p className="mt-6 text-lg text-paper/80">
              Or call{" "}
              <a href={profile.phoneHref} className="whitespace-nowrap font-medium text-paper underline underline-offset-4 hover:text-[#9fd8bf]">
                {profile.phone}
              </a>
            </p>
            <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-paper/80">
              <li>
                <a href={profile.whatsapp} target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-paper">
                  WhatsApp
                </a>
              </li>
              <li>
                <a href={profile.linkedin} target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-paper">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href={profile.github} target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-paper">
                  GitHub
                </a>
              </li>
              <li>
                <a href={profile.resume} className="underline underline-offset-4 hover:text-paper">
                  Résumé (PDF)
                </a>
              </li>
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
