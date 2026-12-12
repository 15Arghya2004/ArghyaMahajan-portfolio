import { Container } from "@/components/ui/container";
import { projects } from "@/data/portfolio";

export function Projects() {
  const featuredProjects = projects.filter(
    (project) => project.classification === "Featured",
  );
  const supportingProjects = projects.filter(
    (project) => project.classification === "Supporting",
  );

  return (
    <section
      id="projects"
      className="border-b border-white/[0.06] py-20 sm:py-24 lg:py-28"
      aria-labelledby="projects-heading"
    >
      <Container>
        <div className="flex flex-col gap-5 border-b border-white/[0.08] pb-8 sm:flex-row sm:items-end sm:justify-between sm:pb-10">
          <div>
            <p className="mb-4 font-sans text-xs font-medium uppercase tracking-[0.18em] text-accent">
              Projects
            </p>
            <h2
              id="projects-heading"
              className="text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-white sm:text-4xl lg:text-[3.75rem]"
            >
              Selected Engineering Work
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-slate-400 sm:text-right">
            Repository-backed security, infrastructure and full-stack engineering projects.
          </p>
        </div>

        <div className="grid pt-10 sm:pt-12 lg:grid-cols-2 lg:gap-x-12">
          {featuredProjects.map((project, index) => (
            <article
              key={project.id}
              className={`border-b border-white/[0.08] pb-10 pt-2 last:border-b-0 sm:pb-12 ${
                index === 2 ? "lg:col-span-2" : ""
              }`}
            >
              <div className={index === 2 ? "lg:max-w-4xl" : ""}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-accent">
                    {project.category}
                  </p>
                  <p className="rounded border border-white/[0.09] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-slate-400">
                    {project.status}
                  </p>
                </div>

                <h3 className="mt-5 text-2xl font-semibold leading-tight text-white sm:text-3xl">
                  {project.title}
                </h3>
                <p className="mt-4 max-w-2xl leading-7 text-slate-300">
                  {project.summary}
                </p>

                <ul className="mt-7 flex flex-wrap gap-2.5" aria-label="Technologies">
                  {project.technologies.map((technology) => (
                    <li
                      key={technology.name}
                      className="rounded-md border border-white/[0.09] bg-[#0d131e] px-3 py-2 text-sm text-slate-300"
                    >
                      {technology.name}
                    </li>
                  ))}
                </ul>

                <div className="mt-8 grid gap-8 border-t border-white/[0.08] pt-7 md:grid-cols-2">
                  <div>
                    <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                      Implemented
                    </p>
                    <ul className="space-y-3">
                      {project.implementedFeatures.slice(0, 5).map((feature) => (
                        <li
                          key={feature}
                          className="relative pl-4 text-sm leading-6 text-slate-400"
                        >
                          <span
                            className="absolute left-0 top-[0.65em] size-1 rounded-full bg-accent"
                            aria-hidden="true"
                          />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                      Verification & evidence
                    </p>
                    <p className="text-sm leading-6 text-slate-400">
                      {project.testing.summary}
                    </p>

                    <details className="mt-5 border-t border-white/[0.08] pt-4">
                      <summary className="cursor-pointer text-sm font-medium text-slate-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
                        Current limitations
                      </summary>
                      <ul className="mt-4 space-y-3">
                        {project.limitations.map((limitation) => (
                          <li
                            key={limitation}
                            className="text-sm leading-6 text-slate-400"
                          >
                            {limitation}
                          </li>
                        ))}
                      </ul>
                    </details>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap gap-x-5 gap-y-3 border-t border-white/[0.08] pt-6">
                  <a
                    href={project.repositoryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-slate-100 transition-colors hover:text-accent"
                    aria-label={`View ${project.title} repository on GitHub`}
                  >
                    View Repository <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 border-t border-white/[0.08] pt-10 sm:mt-16">
          <p className="mb-6 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-accent">
            Supporting work
          </p>
          <div className="grid gap-px overflow-hidden rounded-lg border border-white/[0.08] bg-white/[0.08] md:grid-cols-2">
            {supportingProjects.map((project) => (
              <article
                key={project.id}
                className="bg-[#090e16] p-6 sm:p-8"
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                  {project.category}
                </p>
                <h3 className="mt-4 text-xl font-semibold text-white">
                  {project.title}
                </h3>
                <p className="mt-3 leading-7 text-slate-400">
                  {project.summary}
                </p>
                <div className="mt-6">
                  <a
                    href={project.repositoryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-slate-100 transition-colors hover:text-accent"
                    aria-label={`View ${project.title} repository on GitHub`}
                  >
                    View Repository <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
