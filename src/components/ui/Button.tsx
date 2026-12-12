import type { JSX } from "solid-js";
import { cn } from "@/lib/utils";

type ButtonProps = {
  href: string;
  children: JSX.Element;
  variant?: "primary" | "secondary" | "ghost";
  class?: string;
  external?: boolean;
  icon?: JSX.Element;
};

const base =
  "relative inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium tracking-tight transition-[color,background-color,border-color,box-shadow] duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-safe:active:scale-[0.98]";

const styles = {
  primary:
    "bg-accent text-[#04070e] hover:bg-[#67e8f9] hover:shadow-[0_0_36px_-6px_rgba(34,211,238,0.5)]",
  secondary: "border border-white/15 text-foreground hover:border-accent/50 hover:bg-accent/[0.06]",
  ghost: "text-muted hover:text-foreground",
} as const;

export function Button(props: ButtonProps) {
  const newTab = () => Boolean(props.external) && props.href.startsWith("http");
  return (
    <a
      href={props.href}
      target={newTab() ? "_blank" : undefined}
      rel={newTab() ? "noopener noreferrer" : undefined}
      class={cn(base, styles[props.variant ?? "primary"], props.class)}
    >
      {props.icon}
      {props.children}
    </a>
  );
}