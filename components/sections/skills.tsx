import { Container } from "@/components/ui/container";

const skillCategories = [
  {
    index: "01",
    title: "Programming",
    skills: ["Python", "C", "C++", "JavaScript", "TypeScript"],
  },
  {
    index: "02",
    title: "Backend & APIs",
    skills: ["FastAPI", "REST APIs", "AsyncIO"],
  },
  {
    index: "03",
    title: "Security Engineering",
    skills: ["Wazuh", "Suricata", "Nmap", "Wireshark", "OpenSSL"],
  },
  {
    index: "04",
    title: "Infrastructure & Cloud",
    skills: ["Docker", "AWS", "Linux", "Terraform"],
  },
  {
    index: "05",
    title: "Engineering & Testing",
    skills: ["Git", "GitHub Actions", "Pytest", "Semgrep", "Checkov"],
  },
] as const;

export function Skills() {
  return (
    <section
      id="skills"
      className="border-b border-white/[0.06] py-20 sm:py-24 lg:py-28"
      aria-labelledby="skills-heading"
    >
      <Container>
        <div className="flex flex-col gap-5 border-b border-white/[0.08] pb-8 sm:flex-row sm:items-end sm:justify-between sm:pb-10">
          <div>
            <p className="mb-4 font-sans text-xs font-medium uppercase tracking-[0.18em] text-accent">
              Skills
            </p>
            <h2
              id="skills-heading"
              className="text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-white sm:text-4xl lg:text-[3.75rem]"
            >
              Engineering Toolkit
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-slate-400 sm:text-right">
            Tools and technologies used across security engineering, backend
            development and infrastructure work.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 sm:gap-x-12 lg:gap-x-16">
          {skillCategories.map((category, categoryIndex) => (
            <article
              key={category.title}
              className={`border-b border-white/[0.09] py-9 first:pt-10 last:border-b-0 sm:min-h-44 sm:py-11 ${
                categoryIndex === skillCategories.length - 1
                  ? "sm:col-span-2 lg:py-12"
                  : ""
              }`}
            >
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-[15px] font-medium tracking-[0.12em] text-accent">
                  {category.index}
                </span>
                <h3 className="text-[20px] font-semibold leading-tight text-slate-100 sm:text-[21px]">
                  {category.title}
                </h3>
              </div>

              <ul className="mt-7 flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-md border border-white/[0.10] bg-[#0d131e] px-4 py-2.5 text-[15px] font-medium text-slate-200 transition-colors duration-200 hover:border-accent/25 hover:text-white sm:text-[16px]"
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
