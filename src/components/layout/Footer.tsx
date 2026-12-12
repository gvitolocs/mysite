import { Mail } from "lucide-solid";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/TechIcon";
import { site, footer } from "@/data/content";

const link = "inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground";

export function Footer() {
  const year = new Date().getFullYear();
  const linkedin = site.social.linkedin;

  return (
    <footer class="border-t border-white/[0.08] bg-background">
      <div class="mx-auto flex w-full max-w-7xl flex-col gap-6 px-5 py-12 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
        <div>
          <p class="text-base text-muted">
            © {year} {site.name}. {footer.note}
          </p>
          <p class="mt-1.5 font-mono text-sm text-muted">
            Built with Astro + SolidJS · motion by GSAP · hero particle field in Rust → WebAssembly
          </p>
        </div>
        <div class="flex flex-wrap gap-6 text-sm">
          {linkedin ? (
            <a href={linkedin} target="_blank" rel="noopener noreferrer" class={link}>
              <LinkedInIcon />
              LinkedIn
            </a>
          ) : null}
          <a href={site.social.github} target="_blank" rel="noopener noreferrer" class={link}>
            <GitHubIcon />
            GitHub
          </a>
          <a href={`mailto:${site.email}`} class={link}>
            <Mail class="h-4 w-4" aria-hidden="true" />
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}