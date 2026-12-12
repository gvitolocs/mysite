import { SectionHeading } from "@/components/ui/SectionHeading";
import { Section } from "@/components/layout/Section";
import { guidingPrinciples } from "@/data/content";

export function GuidingPrinciples() {
  return (
    <Section
      id="principles"
      class="border-t border-white/[0.06] bg-surface/30 py-24 md:py-32"
    >
      <SectionHeading
        eyebrow="Guiding principles"
        title="What I optimize for"
        description="Ideas and standards — not borrowed biographies. A concise map of how I think and work."
      />

      <div data-reveal-group class="mt-16 grid gap-x-16 gap-y-12 md:grid-cols-2">
        {guidingPrinciples.map((p) => (
          <article data-reveal-item class="border-t border-white/[0.1] pt-6">
            <h3 class="font-display text-2xl font-semibold tracking-tight text-foreground">{p.title}</h3>
            <p class="mt-3 max-w-xl text-base leading-relaxed text-muted">{p.body}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}