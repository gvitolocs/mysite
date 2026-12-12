import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  class?: string;
};

export function SectionHeading(props: SectionHeadingProps) {
  return (
    <div class={cn("max-w-3xl", props.align === "center" && "mx-auto text-center", props.class)}>
      {props.eyebrow ? (
        <p data-reveal class="font-mono text-sm uppercase tracking-[0.22em] text-accent">
          {props.eyebrow}
        </p>
      ) : null}
      <h2
        data-reveal
        class="font-display mt-4 text-[clamp(2rem,4.5vw,3.25rem)] font-semibold leading-[1.05] tracking-tight text-foreground"
      >
        {props.title}
      </h2>
      {props.description ? (
        <p data-reveal class="mt-5 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
          {props.description}
        </p>
      ) : null}
    </div>
  );
}