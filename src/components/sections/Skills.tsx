import { Code2, Database, Layers, Server, ShieldCheck, Download, type LucideIcon } from "lucide-solid";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechIcon } from "@/components/ui/TechIcon";
import { Section } from "@/components/layout/Section";
import { cv, skills } from "@/data/content";
import { cn } from "@/lib/utils";

const categoryIcon: Record<string, LucideIcon> = {
  Programming: Code2,
  "Backend & data": Database,
  "Infrastructure & web": Server,
  "Systems & security": ShieldCheck,
};

const marquee = [
  "Rust",
  "PostgreSQL",
  "Kubernetes",
  "SolidJS",
  "React",
  "Docker",
  "Cloudflare",
  "Python",
  "Linux",
  "Git",
  "Java",
  "Dart",
  "Flutter",
  "Swift",
  "Kotlin",
  "MySQL",
];

export function Skills() {
  return (
    <Section id="skills" class="border-t border-white/[0.06] py-24 md:py-32">
      <div class="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading eyebrow={skills.eyebrow} title={skills.title} description={skills.summary} class="max-w-xl" />
        {cv.available ? (
          <a
            data-reveal
            href={cv.href}
            class="inline-flex w-fit items-center justify-center gap-2 border border-white/15 px-6 py-3 text-sm font-medium text-foreground transition-colors hover:border-accent/50 hover:bg-accent/[0.06] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <Download class="h-4 w-4" aria-hidden="true" />
            Download CV
          </a>
        ) : null}
      </div>

      <div data-reveal class="mt-12 border-y border-white/[0.08] py-5">
        <p class="font-mono text-sm uppercase tracking-[0.18em] text-accent">Education</p>
        <ul class="mt-3 flex flex-wrap gap-x-8 gap-y-2 text-base text-foreground/90">
          {skills.educationSummary.map((line) => (
            <li>{line}</li>
          ))}
        </ul>
      </div>
      {!cv.available ? (
        <p class="mt-6 text-base text-muted">Full CV available on request — use the contact section.</p>
      ) : null}

      <div
        data-reveal
        class="mt-12 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]"
      >
        <div class="marquee flex w-max motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-4">
          {/* Two copies, each item padded (not gapped), so translateX(-50%) lands exactly on the second copy. */}
          {[...marquee, ...marquee].map((n, i) => (
            <span
              aria-hidden={i >= marquee.length ? "true" : undefined}
              class={cn(
                "inline-flex items-center gap-2 pr-10 font-mono text-sm text-muted motion-reduce:px-3",
                i >= marquee.length && "motion-reduce:hidden",
              )}
            >
              <TechIcon name={n} class="h-5 w-5" />
              {n}
            </span>
          ))}
        </div>
      </div>

      <div data-reveal-group class="mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        {skills.categories.map((cat) => {
          const Icon = categoryIcon[cat.name] ?? Layers;
          return (
            <div data-reveal-item class="border-t border-white/[0.1] pt-6">
              <p class="flex items-center gap-2 font-mono text-sm uppercase tracking-[0.16em] text-accent">
                <Icon class="h-4 w-4" aria-hidden="true" />
                {cat.name}
              </p>
              <ul class="mt-5 space-y-3">
                {cat.items.map((item) => (
                  <li class="flex items-center gap-2.5 text-base text-foreground/90">
                    <TechIcon name={item} class="h-4 w-4" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </Section>
  );
}