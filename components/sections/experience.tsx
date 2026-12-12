import { Container } from "@/components/ui/container";

const cognifyzProjectUrl =
  "https://github.com/15Arghya2004/cognifyz-internship";

export function Experience() {
  return (
    <section
      id="experience"
      className="border-b border-white/[0.06] py-20 sm:py-24 lg:py-28"
      aria-labelledby="experience-heading"
    >
      <Container>
        <p className="mb-4 font-sans text-xs font-medium uppercase tracking-[0.18em] text-accent">
          Experience
        </p>
        <h2
          id="experience-heading"
          className="text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-white sm:text-4xl lg:text-[3.75rem]"
        >
          Professional Experience
        </h2>

        <div className="mt-10 border-t border-white/[0.08] lg:mt-12">
          <article className="grid gap-6 border-b border-white/[0.08] py-8 sm:py-10 lg:grid-cols-[220px_1fr] lg:gap-12">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                September 2026 — Present
              </p>
              <p className="mt-3 text-sm text-slate-400">
                On-site · Chennai, Tamil Nadu, India
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-white sm:text-2xl">
                Product Development Intern
              </h3>
              <p className="mt-2 text-base font-medium text-slate-300">
                Project Xpress
              </p>
              <ul className="mt-6 space-y-3">
                <li className="relative pl-4 text-sm leading-7 text-slate-400">
                  <span
                    className="absolute left-0 top-[0.72em] size-1 rounded-full bg-accent"
                    aria-hidden="true"
                  />
                  Working with the founding team on end-to-end product development.
                </li>
                <li className="relative pl-4 text-sm leading-7 text-slate-400">
                  <span
                    className="absolute left-0 top-[0.72em] size-1 rounded-full bg-accent"
                    aria-hidden="true"
                  />
                  Building secure, AI-powered full-stack web products.
                </li>
                <li className="relative pl-4 text-sm leading-7 text-slate-400">
                  <span
                    className="absolute left-0 top-[0.72em] size-1 rounded-full bg-accent"
                    aria-hidden="true"
                  />
                  Supporting custom software and hardware project development.
                </li>
              </ul>
            </div>
          </article>

          <article className="grid gap-6 border-b border-white/[0.08] py-8 sm:py-10 lg:grid-cols-[220px_1fr] lg:gap-12">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                August 2026 — September 2026
              </p>
              <p className="mt-3 text-sm text-slate-400">Hybrid</p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-white sm:text-2xl">
                Software Development Intern
              </h3>
              <p className="mt-2 text-base font-medium text-slate-300">
                Cognifyz IT Solutions Pvt. Ltd.
              </p>
              <ul className="mt-6 space-y-3">
                <li className="relative pl-4 text-sm leading-7 text-slate-400">
                  <span
                    className="absolute left-0 top-[0.72em] size-1 rounded-full bg-accent"
                    aria-hidden="true"
                  />
                  Completed all six tasks across three levels.
                </li>
                <li className="relative pl-4 text-sm leading-7 text-slate-400">
                  <span
                    className="absolute left-0 top-[0.72em] size-1 rounded-full bg-accent"
                    aria-hidden="true"
                  />
                  Built a full-stack scraping platform with a FastAPI backend and React 19 frontend using TypeScript.
                </li>
                <li className="relative pl-4 text-sm leading-7 text-slate-400">
                  <span
                    className="absolute left-0 top-[0.72em] size-1 rounded-full bg-accent"
                    aria-hidden="true"
                  />
                  38 tests were reported for the completed full-stack scraping work.
                </li>
              </ul>

              <ul className="mt-6 flex flex-wrap gap-2.5" aria-label="Technologies">
                {["Python", "FastAPI", "React 19", "TypeScript"].map(
                  (technology) => (
                    <li
                      key={technology}
                      className="rounded-md border border-white/[0.09] bg-[#0d131e] px-3 py-2 text-sm text-slate-300"
                    >
                      {technology}
                    </li>
                  ),
                )}
              </ul>

              <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3">
                <a
                  href={cognifyzProjectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-slate-300 transition-colors hover:text-accent"
                  aria-label="View the Cognifyz Task 6 GitHub project"
                >
                  Cognifyz Task 6 project <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </article>
        </div>
      </Container>
    </section>
  );
}
