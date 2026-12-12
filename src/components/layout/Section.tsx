import type { JSX } from "solid-js";
import { cn } from "@/lib/utils";

type SectionProps = {
  id: string;
  children: JSX.Element;
  class?: string;
  containerClass?: string;
};

export function Section(props: SectionProps) {
  return (
    <section id={props.id} class={cn("relative scroll-mt-20", props.class)}>
      <div class={cn("mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10", props.containerClass)}>
        {props.children}
      </div>
    </section>
  );
}