import { Container } from "@/components/ui/container";
import { projects } from "@/data/portfolio";

export function About() {
  const repositoryById = Object.fromEntries(
    projects.map((project) => [project.id, project.repositoryUrl]),
  );

  const capabilities = [
    {
      index: "01",
      title: "Security orchestration",
      repositoryTitle: "DfNetX-Core",
      repositoryUrl: repositoryById["dfnetx-core"],
      description:
        "Telemetry ingestion, event normalisation, signature and behavioural detection, incident correlation and SOAR playbooks.",
    },
    {
      index: "02",
      title: "Network security tooling",
      repositoryTitle: "SpectRaven",
      repositoryUrl: repositoryById.spectraven,
      description:
        "Host discovery, TCP scanning, service and banner enumeration, misconfiguration checks and CVE reporting.",
    },
    {
      index: "03",
      title: "DevSecOps controls",
      repositoryTitle: "STEP_JUNE",
      repositoryUrl: repositoryById["step-june"],
      description:
        "Gitleaks secret detection, Semgrep analysis, Checkov IaC checks, Docker hardening and Terraform controls.",
    },
    {
      index: "04",
      title: "Backend and product engineering",
      repositoryTitle: "Cognifyz Task 6",
      repositoryUrl: repositoryById["cognifyz-task-6-web-scraper"],
      description:
        "Python and FastAPI services, asynchronous workflows and full-stack development with React and TypeScript.",
    },
  ];

  return (
    <section
      id="about"
      className="border-b border-white/[0.06] py-20 sm:py-24 lg:py-28"
      aria-labelledby="about-heading"
    >
      <Container>
        <p className="mb-4 font-sans text-xs font-medium uppercase tracking-[0.18em] text-accent">
          About
        </p>
        <h2
          id="about-heading"
          className="max-w-4xl text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-white sm:text-4xl lg:text-[3.75rem]"
        >
          I build practical systems for detecting, analyzing and responding to security problems.
        </h2>
        <p className="mt-7 max-w-3xl text-lg leading-8 text-slate-300 sm:text-xl sm:leading-9">
          My engineering work spans security automation, network tooling, backend
          services and infrastructure hardening. I focus on making security workflows
          observable, modular and maintainable rather than treating them as isolated scripts.
        </p>

        <div className="mt-14 grid border-t border-white/[0.08] sm:grid-cols-2 lg:mt-16">
          {capabilities.map((capability, capabilityIndex) => (
            <article
              key={capability.title}
              className={`border-b border-white/[0.08] py-7 sm:px-7 sm:py-9 ${
                capabilityIndex % 2 === 0 ? "sm:border-r sm:pl-0" : "sm:pr-0"
              } ${capabilityIndex === 0 ? "lg:min-h-56" : ""}`}
            >
              <div className="flex items-start justify-between gap-6">
                <p className="font-mono text-[11px] tracking-[0.18em] text-accent">
                  {capability.index}
                </p>
                <a
                  href={capability.repositoryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-right text-xs font-medium text-slate-400 transition-colors hover:text-accent"
                  aria-label={`View ${capability.repositoryTitle} repository on GitHub`}
                >
                  {capability.repositoryTitle}
                  <span aria-hidden="true" className="ml-2">
                    ↗
                  </span>
                </a>
              </div>
              <h3 className="mt-8 text-xl font-semibold text-white sm:text-2xl">
                {capability.title}
              </h3>
              <p className="mt-3 max-w-xl leading-7 text-slate-400">
                {capability.description}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
