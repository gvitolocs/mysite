import { MapPin } from "lucide-solid";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Section } from "@/components/layout/Section";
import { experience } from "@/data/content";

const kindLabel = {
  education: "Education",
  work: "Experience",
  internship: "Internship",
  milestone: "Milestone",
} as const;

export function Experience() {
  return (
    <Section
      id="experience"
      class="border-t border-white/[0.06] bg-surface/30 py-24 md:py-32"
    >
      <SectionHeading
        eyebrow="Trajectory"
        title="Education & engineering experience"
        description="Current software projects, B2B and industrial internships, and my studies in Italy and Denmark."
      />

      <ul class="mt-16 border-t border-white/[0.08]">
        {experience.map((item) => (
          <li
            data-reveal
            class="grid gap-6 border-b border-white/[0.08] py-10 md:grid-cols-[220px_1fr] md:gap-12"
          >
            <div class="md:pt-1">
              <p class="font-mono text-sm uppercase tracking-[0.16em] text-accent">{kindLabel[item.kind]}</p>
              <p class="mt-3 font-mono text-sm text-muted">{item.period}</p>
              <p class="mt-2 inline-flex items-center gap-1.5 text-sm text-muted">
                <MapPin class="h-3.5 w-3.5" aria-hidden="true" />
                {item.location}
              </p>
            </div>

            <article>
              <div class="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h3 class="font-display text-2xl font-semibold tracking-tight text-foreground">{item.title}</h3>
                <span class="text-sm font-medium text-foreground/80">{item.org}</span>
              </div>
              <p class="mt-4 max-w-3xl text-base leading-relaxed text-muted">{item.summary}</p>
              <ul class="mt-5 flex flex-wrap gap-2">
                {item.tags.map((t) => (
                  <li class="border border-white/[0.08] px-2.5 py-1 text-sm text-foreground/80">{t}</li>
                ))}
              </ul>
            </article>
          </li>
        ))}
      </ul>
    </Section>
  );
}