import { Lock } from "lucide-solid";
import { CardVaultDiagram } from "@/components/diagrams/CardVaultDiagram";
import { HmiDiagram } from "@/components/diagrams/HmiDiagram";
import { PipelineDiagram } from "@/components/diagrams/PipelineDiagram";
import { TmelnikDiagram } from "@/components/diagrams/TmelnikDiagram";
import type { Project } from "@/data/content";
import { cn } from "@/lib/utils";

export type Shot = { src: string; srcset: string; width: number; height: number };
export type Shots = Record<"pokoin" | "cardrail" | "prduct", Shot>;

const diagrams = { pipeline: PipelineDiagram, cardvault: CardVaultDiagram, hmi: HmiDiagram, tmelnik: TmelnikDiagram };

const frame = "group relative overflow-hidden border border-white/[0.08] bg-surface";

/** Live screenshots sit in a slim browser frame; projects without one get a diagram that is labelled as such. */
export function ProjectMedia(props: { media: NonNullable<Project["media"]>; shots: Shots; class?: string }) {
  const media = props.media;
  if (media.kind === "diagram") {
    const Diagram = diagrams[media.diagram];
    return (
      <div class={cn(frame, props.class)}>
        <div class="aspect-[16/9]">
          <Diagram />
        </div>
        <p class="absolute bottom-2 right-3 font-mono text-[13px] uppercase tracking-[0.14em] text-muted/70">
          Architecture diagram
        </p>
      </div>
    );
  }

  const shot = props.shots[media.image];
  return (
    <div class={cn(frame, props.class)}>
      <div class="flex h-8 items-center gap-1.5 border-b border-white/[0.08] px-3">
        <span class="h-1.5 w-1.5 rounded-full bg-white/20" />
        <span class="h-1.5 w-1.5 rounded-full bg-white/20" />
        <span class="h-1.5 w-1.5 rounded-full bg-white/20" />
        <span class="mx-auto inline-flex items-center gap-1.5 bg-white/[0.04] px-3 py-0.5 font-mono text-[13px] text-muted">
          <Lock class="h-3 w-3" aria-hidden="true" />
          {media.host}
        </span>
        <span class="w-[52px]" aria-hidden="true" />
      </div>
      <img
        src={shot.src}
        srcset={shot.srcset}
        sizes="(max-width: 768px) calc(100vw - 40px), (max-width: 1024px) 45vw, 52vw"
        width={shot.width}
        height={shot.height}
        alt={media.alt}
        loading="lazy"
        decoding="async"
        class="aspect-[16/9] w-full object-cover object-top transition-[scale] duration-700 ease-out motion-safe:group-hover:scale-[1.03]"
      />
    </div>
  );
}