import { ProjectMedia, type Shots } from "@/components/projects/ProjectMedia";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechIcon } from "@/components/ui/TechIcon";
import { Section } from "@/components/layout/Section";
import { projects, type Project } from "@/data/content";
import { cn } from "@/lib/utils";

const fmt = (v: number) => v.toLocaleString("en");

/** Bars on a linear scale: the honest picture is that the "after" bar for latency is barely visible. */
function CompareBars(props: { rows: NonNullable<Project["compare"]> }) {
  return (
    <div class="mt-8 space-y-6">
      {props.rows.map((row) => {
        const max = Math.max(row.before, row.after);
        const pct = (v: number) => `${Math.max((v / max) * 100, 1.2)}%`;
        const line = (name: string, v: number, fill: string) => (
          <div class="grid grid-cols-[110px_1fr_96px] items-center gap-3 text-sm">
            <span class="text-muted">{name}</span>
            <span class="h-1.5 overflow-hidden bg-white/[0.05]">
              <span class={cn("bar-grow block h-full", fill)} style={{ width: pct(v) }} />
            </span>
            <span class="text-right font-mono text-foreground/90">
              {fmt(v)} {row.unit}
            </span>
          </div>
        );
        return (
          <div>
            <p class="mb-2 font-mono text-sm uppercase tracking-[0.12em] text-muted">{row.label}</p>
            <div class="space-y-1.5">
              {line(row.beforeLabel, row.before, "bg-white/25")}
              {line(row.afterLabel, row.after, "bg-accent")}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function StackList(props: { stack: string[]; class?: string }) {
  return (
    <ul class={cn("flex flex-wrap gap-2", props.class)}>
      {props.stack.map((s) => (
        <li class="inline-flex items-center gap-1.5 border border-white/[0.08] px-2.5 py-1 font-mono text-sm text-muted">
          <TechIcon name={s} />
          {s}
        </li>
      ))}
    </ul>
  );
}

function ProjectLinks(props: { links: { label: string; href: string }[]; class?: string }) {
  return (
    <div class={cn("flex flex-wrap gap-x-7 gap-y-3 border-t border-white/[0.08] pt-5", props.class)}>
      {props.links.map((l) => {
        const external = l.href.startsWith("http");
        return (
          <a
            href={l.href}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            class="text-sm font-medium text-accent underline decoration-accent/35 underline-offset-4 transition-colors hover:text-[#7deaf9] hover:decoration-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {l.label}
          </a>
        );
      })}
    </div>
  );
}

function Tagline(props: { text: string; accent?: boolean }) {
  return (
    <span
      class={cn(
        "shrink-0 border px-3 py-1 font-mono text-sm uppercase tracking-[0.14em]",
        props.accent ? "border-accent/30 text-accent" : "border-white/[0.12] text-muted",
      )}
    >
      {props.text}
    </span>
  );
}

function MetricsBand(props: { project: Project }) {
  const p = props.project;
  return (
    <div class="border-y border-white/[0.08] py-8">
      <dl class="grid gap-8 sm:grid-cols-2">
        {p.metrics!.map((metric) => (
          <div>
            <dt class="font-mono text-sm uppercase tracking-[0.12em] text-muted">{metric.label}</dt>
            <dd class="font-display mt-2 text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
              {metric.value}
            </dd>
          </div>
        ))}
      </dl>
      {p.compare ? <CompareBars rows={p.compare} /> : null}
      {p.measurementNote ? (
        <p class="mt-7 max-w-2xl text-sm leading-relaxed text-muted">{p.measurementNote}</p>
      ) : null}
    </div>
  );
}

export function Projects(props: { shots: Shots }) {
  // Data-driven split: screenshot-backed products get editorial showcases; diagram-backed ones a compact list.
  const shows = projects.filter((p) => p.media?.kind === "screenshot");
  const flagship = shows[0];
  const pair = shows.slice(1);
  const further = projects.filter((p) => p.media?.kind !== "screenshot");

  return (
    <Section id="projects" class="border-t border-white/[0.06] py-24 md:py-32">
      <SectionHeading
        eyebrow="Portfolio"
        title="Recent projects"
        description="Marketplace services, card inventory, large datasets and B2B product tools."
      />

      {flagship ? (
        <article data-reveal class="mt-16 md:mt-20">
          <header class="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
            <h3 class="font-display text-[clamp(2.5rem,6vw,4.5rem)] font-semibold leading-[0.95] tracking-tight text-foreground">
              {flagship.name}
            </h3>
            <Tagline text={flagship.tagline} accent />
          </header>
          <p class="mt-5 max-w-2xl text-lg font-medium leading-snug text-foreground/90 md:text-xl">
            {flagship.outcome}
          </p>

          <div class="mt-10 grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14 lg:items-start">
            <div data-parallax class="order-1 lg:order-2">
              <ProjectMedia media={flagship.media!} shots={props.shots} />
            </div>
            <div class="order-2 lg:order-1">
              <p class="max-w-xl text-base leading-relaxed text-muted md:text-lg">{flagship.description}</p>
              <div class="mt-9">
                <MetricsBand project={flagship} />
              </div>
              <StackList stack={flagship.stack} class="mt-8" />
              <ProjectLinks links={flagship.links} class="mt-8" />
            </div>
          </div>
        </article>
      ) : null}

      <div class="mt-20 grid gap-14 md:grid-cols-2 md:gap-10 lg:gap-14">
        {pair.map((p) => (
          <article data-reveal class="flex flex-col">
            <ProjectMedia media={p.media!} shots={props.shots} />
            <div class="mt-6 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
              <h3 class="font-display text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
                {p.name}
              </h3>
              <Tagline text={p.tagline} />
            </div>
            <p class="mt-3 text-base font-medium leading-snug text-foreground/90">{p.outcome}</p>
            <p class="mt-3 flex-1 text-base leading-relaxed text-muted">{p.description}</p>
            <StackList stack={p.stack} class="mt-6" />
            <ProjectLinks links={p.links} class="mt-6" />
          </article>
        ))}
      </div>

      <div class="mt-24">
        <p data-reveal class="font-mono text-sm uppercase tracking-[0.22em] text-muted">
          Further work
        </p>
        <ul class="mt-8 border-t border-white/[0.08]">
          {further.map((p) => (
            <li
              data-reveal
              class="grid gap-8 border-b border-white/[0.08] py-10 md:grid-cols-[260px_1fr] md:gap-12 md:items-start"
            >
              <div class="md:sticky md:top-28">
                <ProjectMedia media={p.media!} shots={props.shots} />
              </div>
              <div>
                <div class="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                  <h3 class="font-display text-2xl font-semibold tracking-tight text-foreground">{p.name}</h3>
                  <Tagline text={p.tagline} />
                </div>
                <p class="mt-3 text-base font-medium leading-snug text-foreground/90">{p.outcome}</p>
                <p class="mt-3 max-w-3xl text-base leading-relaxed text-muted">{p.description}</p>

                {p.metrics ? (
                  <dl class="mt-6 grid gap-5 border-y border-white/[0.08] py-5 sm:grid-cols-2">
                    {p.metrics.map((m) => (
                      <div class="flex items-baseline gap-3">
                        <dd class="font-display text-xl font-semibold tracking-tight text-foreground">{m.value}</dd>
                        <dt class="text-sm text-muted">{m.label}</dt>
                      </div>
                    ))}
                  </dl>
                ) : null}
                {p.measurementNote ? (
                  <p class="mt-4 max-w-2xl text-sm leading-relaxed text-muted">{p.measurementNote}</p>
                ) : null}

                <StackList stack={p.stack} class="mt-6" />
                <ProjectLinks links={p.links} class="mt-6" />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}