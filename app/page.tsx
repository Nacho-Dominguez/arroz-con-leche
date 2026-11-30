import type { CSSProperties } from "react";
import { LocalTime } from "@/components/LocalTime";
import { WorkStrip } from "@/components/WorkStrip";
import { about, colophon, experience, lab, person, stack, works } from "@/data/site";

const i = (n: number) => ({ "--i": n }) as CSSProperties;

export default function Home() {
  return (
    <main className="pb-10">
      {/* Hero: face, name, and what I am, in one breath. Work follows right after. */}
      <section className="col pt-14 md:pt-20">
        <div className="rise avatar" style={i(0)} role="img" aria-label="Photo placeholder">
          {person.initials}
        </div>
        <h1 className="rise mt-6 text-[1.0625rem] leading-relaxed" style={i(1)}>
          Hey, I&apos;m {person.name}, a product designer.{" "}
          <span className="muted">I design in Figma and build in the repo.</span>
        </h1>
        <p className="rise muted mt-4 leading-relaxed" style={i(2)}>
          {person.sub}
        </p>
      </section>

      <div className="rise" style={i(3)}>
        <WorkStrip works={works} />
      </div>

      <section id="lab" className="col section">
        <h2 className="label">Lab</h2>
        <p className="muted -mt-2 mb-4 text-[0.9375rem]">Experiments and small tools. Separate from the work above.</p>
        <ul>
          {lab.map((item) => (
            <li key={item.name} className="row">
              <span className="muted">{item.date}</span>
              <span>
                {item.name} <span className="faint">{item.type}</span>
                <span className="muted block text-[0.9375rem] leading-snug">{item.note}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section id="about" className="col section">
        <h2 className="label">About</h2>
        <div className="muted grid gap-4 leading-relaxed">
          {about.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </section>

      <section className="col section">
        <h2 className="label">Experience</h2>
        <ul>
          {experience.map((r) => (
            <li key={r.years} className="row">
              <span className="muted">{r.years}</span>
              <span>
                {r.title} <span className="faint">{r.org}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="col section">
        <h2 className="label">Stack</h2>
        <p className="muted">{stack.join(", ")}</p>
      </section>

      <section id="contact" className="col section">
        <h2 className="label">Contact</h2>
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          <li><a className="link" href={`mailto:${person.email}`}>Email</a></li>
          {person.links.map((l) => (
            <li key={l.label}><a className="link" href={l.href}>{l.label}</a></li>
          ))}
        </ul>
      </section>

      <footer className="col section flex items-center justify-between gap-4 text-[0.8125rem]">
        <span className="muted">
          {person.location} · <LocalTime />
        </span>
        <span className="pill">v0.1</span>
      </footer>
      <p className="col faint mt-3 text-[0.75rem]">{colophon}</p>
    </main>
  );
}
