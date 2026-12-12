import type { JSX } from "solid-js";

/** Static backdrop: one restrained ink-to-cyan tint and a bottom hairline. No JS, no blobs. */
export function AnimatedBackground(props: { children?: JSX.Element }) {
  return (
    <div class="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div class="absolute inset-0 bg-[radial-gradient(ellipse_90%_60%_at_72%_-10%,rgba(34,211,238,0.10),transparent)]" />
      {props.children}
    </div>
  );
}