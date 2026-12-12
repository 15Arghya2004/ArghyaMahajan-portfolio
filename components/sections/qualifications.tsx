import { Container } from "@/components/ui/container";
import { contactConfig } from "@/data/contact";
import { ProjectEnquiryForm } from "@/components/sections/project-enquiry-form";

const credentials = [
  {
    issuer: "Cisco Networking Academy",
    name: "Networking Basics",
    detail: "Credential ID 1c75ee0c-8914-4997-9104-3b2f7f0d1744",
    issued: "November 2025",
    expiry: null,
    verificationUrl: null,
  },
  {
    issuer: "Amazon Web Services (AWS)",
    name: "AWS Certified CloudOps Engineer – Associate",
    detail: "Exam SOA-C03 · Credential ID df60ab03a6eb4c2c281406b0bd4648126",
    issued: "October 2026",
    expiry: "October 2029",
    verificationUrl:
      "https://www.credly.com/badges/38fd5af1-abc6-4551-8189-d890c907203d/public_url",
  },
  {
    issuer: "Red Hat",
    name: "Red Hat OpenShift Development I: Introduction to Containers with Podman",
    detail: "DO188 – RHA · Version 4.18",
    issued: "September 2025",
    expiry: null,
    verificationUrl: null,
  },
  {
    issuer: "Google",
    name: "Foundations of Cybersecurity",
    detail: "Credential ID P21G28NRVOA8",
    issued: "June 2025",
    expiry: null,
    verificationUrl: null,
  },
  {
    issuer: "Deloitte Australia / Forage",
    name: "Cyber Job Simulation",
    detail: "Credential ID zNNnZvoMnsRAozcu9",
    issued: "July 2025",
    expiry: null,
    verificationUrl: null,
  },
] as const;

const linkedinUrl = "https://www.linkedin.com/in/arghya-mahajan/";
const githubUrl = "https://github.com/15Arghya2004";

export function Qualifications() {
  return (
    <section
      id="qualifications"
      className="border-b border-white/[0.06] py-20 sm:py-24 lg:py-28"
      aria-labelledby="qualifications-heading"
    >
      <Container>
        <p className="mb-4 font-sans text-xs font-medium uppercase tracking-[0.18em] text-accent">
          Education & Credentials
        </p>
        <h2
          id="qualifications-heading"
          className="text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-white sm:text-4xl lg:text-[3.75rem]"
        >
          Education & Credentials
        </h2>

        <div className="mt-10 grid gap-10 border-t border-white/[0.08] pt-8 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16 lg:pt-10">
          <article>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-accent">
              Education
            </p>
            <h3 className="mt-5 text-xl font-semibold text-white sm:text-2xl">
              SRM Institute of Science and Technology
            </h3>
            <p className="mt-3 text-base text-slate-300">
              Bachelor of Technology — Computer Science and Engineering (Cyber Security)
            </p>
            <p className="mt-2 font-mono text-xs uppercase tracking-[0.12em] text-slate-500">
              July 2023 – June 2027
            </p>
          </article>

          <div>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-accent">
              Certifications
            </p>
            <div className="mt-5 divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {credentials.map((credential) => (
                <article
                  key={`${credential.issuer}-${credential.name}`}
                  className="py-6 first:pt-5"
                >
                  <p className="text-sm font-medium text-accent">
                    {credential.issuer}
                  </p>
                  <h3 className="mt-2 text-lg font-semibold leading-7 text-white sm:text-xl">
                    {credential.name}
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-400">
                    {credential.issued ? <p>Issued {credential.issued}</p> : null}
                    {credential.expiry ? <p>Expires {credential.expiry}</p> : null}
                    <p>{credential.detail}</p>
                  </div>
                  {credential.verificationUrl ? (
                    <a
                      href={credential.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex text-sm font-medium text-slate-300 transition-colors hover:text-accent"
                      aria-label={`Verify ${credential.name} credential`}
                    >
                      Verify Credential <span aria-hidden="true">↗</span>
                    </a>
                  ) : null}
                </article>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function Contact() {
  return (
    <section
      id="contact"
      className="border-b border-white/[0.06] py-16 sm:py-20"
      aria-labelledby="contact-heading"
    >
      <Container>
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="mb-3 font-sans text-xs font-medium uppercase tracking-[0.18em] text-accent">
              PROJECT ENQUIRIES
            </p>
            <h2
              id="contact-heading"
              className="text-2xl font-semibold text-white sm:text-3xl"
            >
              Tell Me What You Need Built.
            </h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-slate-400">
              Share your project requirements, technical challenges or business needs.
              I&apos;ll review the scope, discuss a suitable engineering approach and work
              towards delivering a solution that meets your requirements.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href={`mailto:${contactConfig.email}`}
              className="inline-flex min-h-11 items-center justify-center rounded-md border border-accent/30 bg-accent/[0.07] px-4 text-sm font-semibold text-accent transition-colors hover:border-accent/50"
              aria-label={`Email Arghya Mahajan at ${contactConfig.email}`}
            >
              Email Me
            </a>
            <a
              href={contactConfig.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center rounded-md border border-white/[0.10] bg-white/[0.025] px-4 text-sm font-semibold text-slate-200 transition-colors hover:border-accent/30 hover:text-accent"
              aria-label={`Message Arghya Mahajan on WhatsApp at ${contactConfig.phoneDisplay}`}
            >
              WhatsApp Me
            </a>
            <a
              href={contactConfig.telUrl}
              className="inline-flex min-h-11 items-center justify-center rounded-md border border-white/[0.10] bg-white/[0.025] px-4 text-sm font-semibold text-slate-200 transition-colors hover:border-accent/30 hover:text-accent"
              aria-label={`Call Arghya Mahajan at ${contactConfig.phoneDisplay}`}
            >
              Call Me
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-white/[0.08] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-1 text-sm text-slate-400">
            <a
              href={`mailto:${contactConfig.email}`}
              className="transition-colors hover:text-accent"
              aria-label={`Email Arghya Mahajan at ${contactConfig.email}`}
            >
              {contactConfig.email}
            </a>
            <a
              href={contactConfig.telUrl}
              className="transition-colors hover:text-accent"
              aria-label={`Call Arghya Mahajan at ${contactConfig.phoneDisplay}`}
            >
              {contactConfig.phoneDisplay}
            </a>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center rounded-md border border-white/[0.10] bg-white/[0.025] px-4 text-sm font-semibold text-slate-200 transition-colors hover:border-accent/30 hover:text-accent"
              aria-label="Arghya Mahajan on GitHub (opens in a new tab)"
            >
              GitHub <span aria-hidden="true" className="ml-2">↗</span>
            </a>
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center rounded-md border border-white/[0.10] bg-white/[0.025] px-4 text-sm font-semibold text-slate-200 transition-colors hover:border-accent/30 hover:text-accent"
              aria-label="Arghya Mahajan on LinkedIn (opens in a new tab)"
            >
              LinkedIn <span aria-hidden="true" className="ml-2">↗</span>
            </a>
          </div>
        </div>
        <ProjectEnquiryForm />
      </Container>
    </section>
  );
}
