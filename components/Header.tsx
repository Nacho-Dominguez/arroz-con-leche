import Link from "next/link";
import { person } from "@/data/site";
import { SoundToggle, ThemeToggle } from "./Controls";

export function Header() {
  return (
    <header className="col flex items-center justify-between pt-8 pb-4">
      <Link href="/" className="text-[0.9375rem] font-medium tracking-tight">
        {person.name}
      </Link>
      <nav className="-mr-2 flex items-center" aria-label="Primary">
        <div className="hidden items-center sm:flex">
          <Link href="/#work" className="nav-link">Work</Link>
          <Link href="/#lab" className="nav-link">Lab</Link>
          <Link href="/#contact" className="nav-link">Contact</Link>
          <span className="mx-1.5 h-4 w-px bg-[var(--border)]" aria-hidden />
        </div>
        <SoundToggle />
        <ThemeToggle />
      </nav>
    </header>
  );
}
