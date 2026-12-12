import type { JSX } from "solid-js";
import { Download, MapPin } from "lucide-solid";
import { Button } from "@/components/ui/Button";
import { AnimatedBackground } from "@/components/layout/AnimatedBackground";
import { hero, site } from "@/data/content";

export type Portrait = { src: string; srcset: string; width: number; height: number };

export function Hero(props: { portrait: Portrait; children?: JSX.Element }) {
  const lastName = site.name.split(" ").slice(1).join(" ");

  return (
    <section id="hero" class="relative overflow-hidden">
      <AnimatedBackground>{props.children}</AnimatedBackground>
      <div class="grain pointer-events-none" />

      <div class="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div class="grid gap-14 pt-32 pb-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:pt-44 lg:pb-24">
          <div>
            <p class="hero-enter font-mono text-sm uppercase tracking-[0.22em] text-accent">
              {hero.presence.label} · {site.location}
            </p>

            <h1 class="hero-enter font-display mt-7 text-[clamp(3.25rem,9.5vw,7.5rem)] font-semibold leading-[0.94] tracking-[-0.02em] text-foreground">
              {site.firstName}
              <br />
              {lastName}
              <span class="text-accent">.</span>
            </h1>

            <p class="hero-enter mt-8 max-w-xl font-display text-xl font-medium leading-snug text-foreground/90 md:text-2xl">
              {hero.headline}
            </p>

            <p class="hero-enter mt-5 max-w-xl text-base leading-relaxed text-muted md:text-lg">
              {hero.subhead}
            </p>

            <div class="hero-enter mt-10 flex flex-wrap gap-3">
              <Button href={hero.primaryCta.href}>{hero.primaryCta.label}</Button>
              <Button
                href={hero.secondaryCta.href}
                variant="secondary"
                icon={<Download class="h-4 w-4" aria-hidden="true" />}
              >
                {hero.secondaryCta.label}
              </Button>
            </div>

            <div class="hero-enter mt-14 border-t border-white/[0.08] pt-5 lg:mt-20">
              <p class="font-mono text-sm uppercase tracking-[0.16em] text-muted">{hero.presence.line1}</p>
            </div>
          </div>

          <div class="hero-enter relative lg:pt-6">
            <figure class="relative mx-auto w-full max-w-md lg:max-w-none">
              <div class="relative overflow-hidden border border-white/10 bg-surface">
                <div class="relative aspect-square w-full">
                  <img
                    src={props.portrait.src}
                    srcset={props.portrait.srcset}
                    sizes="(max-width: 480px) calc(100vw - 40px), (max-width: 1023px) 448px, 480px"
                    width={props.portrait.width}
                    height={props.portrait.height}
                    alt="Portrait of Giuseppe Vitolo"
                    fetchpriority="high"
                    decoding="async"
                    class="absolute inset-0 h-full w-full object-cover"
                  />
                </div>
              </div>
              <figcaption class="mt-5 space-y-2.5 border-t border-white/[0.08] pt-4 font-mono text-sm tracking-[0.06em] text-muted">
                <p class="uppercase tracking-[0.16em]">{hero.presence.line2}</p>
                <p class="inline-flex items-center gap-1.5">
                  <MapPin class="h-3.5 w-3.5" aria-hidden="true" />
                  {site.location} · Europe/Copenhagen
                </p>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}