import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { ProfilePhoto } from "@/components/sections/profile-photo";
import { existsSync } from "node:fs";
import { join } from "node:path";

export function Hero() {
  const hasResume = existsSync(join(process.cwd(), "public/resume.pdf"));

  return (
    <section
      id="top"
      className="relative min-h-[720px] overflow-hidden border-b border-white/[0.06] pt-[72px]"
      aria-labelledby="hero-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.28]"
        aria-hidden="true"
        style={{
          backgroundImage:
            "linear-gradient(rgba(148,163,184,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.06) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage: "linear-gradient(to bottom, black, transparent 85%)",
        }}
      />

      <Container className="relative grid min-h-[648px] items-start gap-0 pb-12 pt-8 lg:grid-cols-[minmax(0,1fr)_390px] lg:grid-rows-[auto_auto_auto_auto_auto_auto_auto] lg:gap-x-16 lg:gap-y-0 lg:pb-16 lg:pt-10">
        <p className="mb-[16px]! flex w-fit items-center gap-2 rounded-full border border-accent/15 bg-accent/[0.055] px-3 py-1.5 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-accent lg:col-start-1 lg:row-start-1">
          <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
          Available for opportunities
        </p>

        <p className="mb-3 font-sans text-sm font-medium uppercase tracking-[0.16em] text-slate-400 lg:col-start-1 lg:row-start-2">
          Arghya Mahajan
        </p>
        <h1
          id="hero-heading"
          className="text-[clamp(2.75rem,7vw,5.75rem)] font-semibold leading-[1.04] tracking-[-0.055em] text-white lg:col-start-1 lg:row-start-3"
        >
          Security
          <span className="block text-accent">Automation Engineer</span>
        </h1>
        <p className="mt-[18px]! text-base font-medium text-slate-300 sm:text-lg lg:col-start-1 lg:row-start-4">
          Cybersecurity Engineering <span className="mx-2 text-slate-600">|</span>{" "}
          Product Engineering
        </p>
        <p className="mt-[18px]! max-w-[610px] text-lg leading-8 text-slate-400 sm:text-xl lg:col-start-1 lg:row-start-5">
          Building secure, automated and reliable solutions for real-world security problems.
        </p>

        <div className="mt-9 flex flex-col gap-3 sm:flex-row lg:col-start-1 lg:row-start-6 lg:mt-8">
          <Button href="#projects">Explore Projects</Button>
          <span
            className="inline-flex min-h-12 cursor-not-allowed items-center justify-center rounded-lg border border-white/12 bg-white/[0.035] px-5 text-sm font-semibold text-slate-300"
            title="Public email address not configured"
            aria-label="Contact Me, public email address not configured"
          >
            Contact Me
          </span>
        </div>

        {hasResume ? (
          <a
            href="/resume.pdf"
            download
            className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-md border border-white/10 px-4 text-sm font-semibold text-slate-300 transition-colors hover:border-accent/30 hover:text-accent lg:col-start-1 lg:row-start-7"
          >
            Download Resume
            <span aria-hidden="true">↓</span>
          </a>
        ) : (
          <div className="mt-5 flex items-center gap-3 text-xs text-slate-500 lg:col-start-1 lg:row-start-7">
            <span className="h-px w-6 bg-white/10" aria-hidden="true" />
            <span>Resume PDF</span>
            <span
              className="rounded border border-white/[0.08] px-2 py-1 font-mono text-[10px] uppercase tracking-[0.12em]"
              title="Place the real resume at public/resume.pdf"
            >
              coming soon
            </span>
          </div>
        )}

        <div className="mx-auto mt-12 h-auto w-full max-w-[390px] lg:relative lg:col-start-2 lg:row-start-1 lg:row-span-7 lg:m-0 lg:h-0 lg:w-[390px] lg:max-w-none lg:self-center">
          <div className="w-full lg:absolute lg:left-0 lg:top-1/2 lg:w-[390px] lg:-translate-y-1/2">
            <ProfilePhoto />
          </div>
        </div>
      </Container>
    </section>
  );
}
