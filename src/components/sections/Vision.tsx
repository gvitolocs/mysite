import { SectionHeading } from "@/components/ui/SectionHeading";
import { Section } from "@/components/layout/Section";
import { vision } from "@/data/content";

export function Vision() {
  return (
    <Section id="vision" class="border-t border-white/[0.06] py-24 md:py-32">
      <div class="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <SectionHeading eyebrow={vision.eyebrow} title={vision.title} />

        <div>
          <div data-reveal-group class="space-y-5">
            {vision.paragraphs.map((p) => (
              <p data-reveal-item class="max-w-2xl text-base leading-relaxed text-muted md:text-lg">{p}</p>
            ))}
          </div>

          <div data-reveal-group class="mt-14 grid gap-10 sm:grid-cols-3">
            {vision.pillars.map((pillar) => (
              <div data-reveal-item class="border-t border-white/[0.1] pt-5">
                <h3 class="font-display text-lg font-semibold tracking-tight text-foreground">{pillar.title}</h3>
                <p class="mt-2 text-base leading-relaxed text-muted">{pillar.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}