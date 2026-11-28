import Link from "next/link";
import { profile } from "@/content/data";

export default function Footer() {
  return (
    <footer className="border-t border-rule">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-8 text-sm text-muted sm:flex-row sm:justify-between sm:px-8">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <p className="flex gap-5">
          <Link href="/about" className="underline underline-offset-4 hover:text-green">About</Link>
          <Link href="/#work" className="underline underline-offset-4 hover:text-green">Work</Link>
          <Link href="/#contact" className="underline underline-offset-4 hover:text-green">Contact</Link>
        </p>
      </div>
    </footer>
  );
}
