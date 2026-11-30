import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ViewTransition } from "react";
import { Placeholder } from "@/components/Placeholder";
import { colophon, works } from "@/data/site";

export function generateStaticParams() {
  return works.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata(props: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const w = works.find((x) => x.slug === slug);
  return w ? { title: `${w.name}: ${w.result}` } : {};
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="cs-block">
      <h2 className="label mb-1.5">{title}</h2>
      <div>{children}</div>
    </div>
  );
}

export default async function CaseStudy(props: PageProps<"/work/[slug]">) {
  const { slug } = await props.params;
  const i = works.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const w = works[i];
  const next = works[(i + 1) % works.length];

  return (
    <main className="pb-10">
      <div className="col pt-10 md:pt-14">
        <Link href="/#work" className="nav-link -ml-2">← Work</Link>

        {/* Result first: the steaming pie, then the how. */}
        <h1 className="mt-6 text-[1.0625rem] font-medium">{w.name}</h1>
        <p className="mt-1 text-[1.5rem] leading-tight tracking-tight text-balance">{w.result}</p>
        <div className="mt-5 flex items-baseline gap-3">
          <span className="text-[2rem] font-medium leading-none tracking-tight">{w.metric.value}</span>
          <span className="muted text-[0.9375rem]">{w.metric.label}</span>
        </div>
        <p className="muted mt-4">{w.role}</p>
        <p className="faint mt-1 font-mono text-[0.75rem]">{w.tags.join(" · ")} · {w.year}</p>
      </div>

      {/* The work, big. Morphs from the card on the home page. */}
      <div className="cs-wide mt-10">
        <ViewTransition name={`work-${w.slug}`} share="morph" default="none">
          <Placeholder work={w} className="aspect-[16/10]" />
        </ViewTransition>
      </div>

      <div className="col mt-10">
        <Block title="Problem"><p>{w.problem}</p></Block>
        <Block title="Decision"><p>{w.decision}</p></Block>
        <Block title="Impact"><p>{w.impact}</p></Block>
        <Block title="What I owned">
          <ul className="cs-list">{w.owned.map((o) => <li key={o}>{o}</li>)}</ul>
        </Block>
        <Block title="What I rejected">
          <ul className="cs-list">{w.rejected.map((o) => <li key={o}>{o}</li>)}</ul>
        </Block>
        {w.ai && (
          <Block title="AI and me">
            <p><span className="muted">AI:</span> {w.ai.ai}</p>
            <p className="mt-1.5"><span className="muted">Me:</span> {w.ai.me}</p>
          </Block>
        )}

        <Link href={`/work/${next.slug}`} className="work-card cs-block mt-8 block">
          <span className="label mb-0 block">Next</span>
          <span className="work-card-name font-medium">{next.name}</span>{" "}
          <span className="muted">{next.result}</span>
        </Link>

        <p className="faint mt-10 text-[0.75rem]">{colophon}</p>
      </div>
    </main>
  );
}
