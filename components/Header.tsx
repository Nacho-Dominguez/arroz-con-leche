import Link from "next/link";
import { person } from "@/data/site";
import { SoundToggle, ThemeToggle } from "./Controls";

// Name and links sit in the column. On wide screens the sound/theme controls
// pin to the viewport's right edge, out of the reading column.
export function Header() {
  return (
    <header className="relative">
      <div className="col flex items-center justify-between pt-8 pb-4">
        <Link href="/" className="text-[0.9375rem] font-medium tracking-[-0.025em]">
          {person.name}
        </Link>
        <nav className="-mr-2 flex h-9 items-center" aria-label="Primary">
          <div className="hidden items-center sm:flex">
            <Link href="/#work" className="nav-link">Work</Link>
            <Link href="/#lab" className="nav-link">Lab</Link>
            <Link href="/#contact" className="nav-link">Contact</Link>
          </div>
          <div className="flex items-center min-[1100px]:absolute min-[1100px]:top-[calc(50%+2px)] min-[1100px]:right-12 min-[1100px]:-translate-y-1/2">
            <SoundToggle />
            <ThemeToggle />
          </div>
        </nav>
      </div>
    </header>
  );
}
