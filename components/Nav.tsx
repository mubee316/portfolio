import Link from "next/link";
import { profile } from "@/content/data";
import Logo from "@/components/Logo";

const links = [
  { href: "/#work", label: "Work" },
  { href: "/#experience", label: "Experience" },
  { href: "/about", label: "About" },
  { href: "/#notes", label: "Notes" },
  { href: "/#contact", label: "Contact" },
];

export default function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-rule/70 bg-paper/85 backdrop-blur">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 py-4 sm:px-8"
      >
        <Link href="/" className="flex items-center gap-3 font-display text-lg font-bold tracking-tight">
          <Logo className="h-7 w-auto" title="" />
          <span>{profile.name}</span>
        </Link>
        <div className="flex items-center gap-5 text-[0.95rem] text-ink-2">
          <ul className="hidden items-center gap-5 sm:flex">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-green">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <a
            href={profile.resume}
            className="rounded-full border border-ink px-4 py-1.5 font-medium text-ink hover:bg-ink hover:text-paper"
          >
            Résumé
          </a>
        </div>
      </nav>
    </header>
  );
}
