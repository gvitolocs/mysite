import { Download, Mail, MapPin } from "lucide-solid";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/TechIcon";
import { contact, cv, site } from "@/data/content";

const link =
  "inline-flex items-center gap-1.5 text-sm font-medium underline decoration-[#3d4a5c]/40 underline-offset-4 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0e7490]";

/** The light feature surface: an intentional contrast break that closes the page on the CV and contact links. */
export function Contact() {
  const linkedin = site.social.linkedin;

  return (
    <section id="contact" class="relative scroll-mt-20 bg-paper text-paper-ink">
      <div class="mx-auto w-full max-w-7xl px-5 py-24 sm:px-8 md:py-32 lg:px-10">
        <div class="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:gap-20">
          <div>
            <p data-reveal class="font-mono text-sm uppercase tracking-[0.22em] text-[#0e7490]">
              {contact.eyebrow}
            </p>
            <h2
              data-reveal
              class="font-display mt-4 text-[clamp(2.5rem,6vw,4.5rem)] font-semibold leading-[1.0] tracking-tight"
            >
              {contact.title}
            </h2>
            <p data-reveal class="mt-6 max-w-xl text-lg leading-relaxed text-[#3d4a5c]">
              {contact.body}
            </p>
          </div>

          <div data-reveal class="flex flex-col gap-5 lg:items-end">
            <div class="flex flex-wrap gap-3">
              <a
                href={`mailto:${site.email}`}
                class="inline-flex items-center gap-2 bg-paper-ink px-6 py-3 text-sm font-medium text-paper transition-colors hover:bg-[#182740] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0e7490]"
              >
                <Mail class="h-4 w-4" aria-hidden="true" />
                Email
              </a>
              <a
                href={site.social.github}
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 border border-paper-ink/25 px-6 py-3 text-sm font-medium text-paper-ink transition-colors hover:border-paper-ink/50 hover:bg-paper-ink/[0.04] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0e7490]"
              >
                <GitHubIcon class="h-4 w-4" />
                GitHub
              </a>
              {linkedin ? (
                <a
                  href={linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-2 border border-paper-ink/25 px-6 py-3 text-sm font-medium text-paper-ink transition-colors hover:border-paper-ink/50 hover:bg-paper-ink/[0.04] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0e7490]"
                >
                  <LinkedInIcon class="h-4 w-4" />
                  LinkedIn
                </a>
              ) : null}
            </div>

            <div class="flex flex-wrap gap-x-6 gap-y-3 text-sm text-[#3d4a5c]">
              <a href={`mailto:${site.email}`} class={`${link} hover:text-paper-ink`}>
                {site.email}
              </a>
              {cv.available ? (
                <a href={cv.href} class={`${link} hover:text-paper-ink`}>
                  <Download class="h-3.5 w-3.5" aria-hidden="true" />
                  CV (PDF)
                </a>
              ) : null}
            </div>

            <p class="inline-flex items-center gap-1.5 text-sm text-[#5b6b7d]">
              <MapPin class="h-3.5 w-3.5" aria-hidden="true" />
              {contact.replyNote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}