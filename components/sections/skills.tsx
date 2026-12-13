import { Container } from "@/components/ui/container";
import { skillCategories } from "@/data/portfolio";

export function Skills() {
  return (
    <section
      id="skills"
      className="border-b border-white/[0.06] py-20 sm:py-24 lg:py-28"
      aria-labelledby="skills-heading"
    >
      <Container className="max-w-[1320px]">
        <div className="flex flex-col gap-5 border-b border-white/[0.08] pb-8 sm:flex-row sm:items-end sm:justify-between sm:pb-10">
          <div>
            <p className="mb-4 font-sans text-xs font-medium uppercase tracking-[0.18em] text-accent">
              Skills
            </p>
            <h2
              id="skills-heading"
              className="text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-white sm:text-4xl lg:text-5xl"
            >
              Engineering Toolkit
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-slate-400 sm:text-right">
            A consolidated toolkit spanning software engineering, security
            operations, threat investigation, forensics and infrastructure.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 sm:gap-x-10">
          {skillCategories.map((category) => (
            <article
              key={category.title}
              className="border-b border-white/[0.09] py-8 first:pt-9 last:border-b-0 sm:py-9"
            >
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-sm font-medium tracking-[0.12em] text-accent">
                  {category.index}
                </span>
                <h3 className="text-lg font-semibold leading-tight text-slate-100">
                  {category.title}
                </h3>
              </div>

              <ul className="mt-5 flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-md border border-white/[0.10] bg-[#0d131e] px-3 py-1.5 text-[13px] font-medium text-slate-200 transition-colors duration-200 hover:border-accent/25 hover:text-white"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
