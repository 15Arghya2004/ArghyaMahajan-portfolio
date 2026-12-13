import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

const resumeUrl = "/documents/Arghya-Mahajan-Resume.pdf";

export function Resume() {
  return (
    <section
      id="resume"
      className="border-b border-white/[0.06] py-20 sm:py-24 lg:py-28"
      aria-labelledby="resume-heading"
    >
      <Container>
        <p className="mb-4 font-sans text-xs font-medium uppercase tracking-[0.18em] text-accent">
          Resume
        </p>
        <div className="flex flex-col gap-8 border-t border-white/[0.08] pt-8 sm:pt-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2
              id="resume-heading"
              className="text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-white sm:text-4xl lg:text-[3.75rem]"
            >
              Resume
            </h2>
            <p className="mt-5 text-base leading-7 text-slate-400 sm:text-lg sm:leading-8">
              Explore my experience, technical background, projects and qualifications in cybersecurity engineering.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Button href={resumeUrl} download="Arghya-Mahajan-Resume.pdf">
              Download Resume
              <span aria-hidden="true" className="ml-2">↓</span>
            </Button>
            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center rounded-lg border border-white/12 bg-white/[0.035] px-5 text-sm font-semibold text-slate-100 transition-colors hover:border-white/25 hover:bg-white/[0.07]"
              aria-label="View resume PDF in a new tab"
            >
              View Resume <span aria-hidden="true" className="ml-2">↗</span>
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
