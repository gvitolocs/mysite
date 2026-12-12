import { SectionHeading } from "@/components/ui/SectionHeading";
import { Section } from "@/components/layout/Section";
import { about } from "@/data/content";

export function About() {
  return (
    <Section id="about" class="py-24 md:py-32">
      <div class="grid gap-14 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
        <div>
          <SectionHeading eyebrow={about.eyebrow} title={about.title} />
          <div data-reveal-group class="mt-10 space-y-6">
            {about.paragraphs.map((p, i) => (
              <p
                data-reveal-item
                class={
                  i === 0
                    ? "max-w-2xl text-lg leading-relaxed text-foreground/90 md:text-xl"
                    : "max-w-2xl text-base leading-relaxed text-muted md:text-lg"
                }
              >
                {p}
              </p>
            ))}
          </div>
        </div>

        <div data-reveal class="lg:sticky lg:top-28 lg:self-start">
          <dl class="border-t border-white/[0.1]">
            {about.highlights.map((h) => (
              <div class="flex items-baseline justify-between gap-6 border-b border-white/[0.08] py-5">
                <dt class="shrink-0 font-mono text-sm uppercase tracking-[0.14em] text-muted">{h.label}</dt>
                <dd class="text-right text-base font-medium text-foreground">{h.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
}