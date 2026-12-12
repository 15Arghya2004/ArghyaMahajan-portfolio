"use client";

import { useRef, useState, type FormEvent } from "react";

type SubmissionState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; message: string }
  | { status: "error"; message: string };

const budgetOptions = [
  "To be discussed",
  "Under ₹10,000",
  "₹10,000–₹25,000",
  "₹25,000–₹50,000",
  "₹50,000–₹1,00,000",
  "Above ₹1,00,000",
] as const;

const timelineOptions = [
  "Flexible",
  "Within 1–2 weeks",
  "Within 1 month",
  "1–3 months",
  "More than 3 months",
] as const;

const fieldClasses =
  "mt-2 min-h-12 w-full rounded-md border border-white/[0.10] bg-[#0d131e] px-3.5 py-3 text-sm text-slate-100 outline-none placeholder:text-slate-500 focus:border-accent/50 focus:ring-2 focus:ring-accent/15";

export function ProjectEnquiryForm() {
  const [submission, setSubmission] = useState<SubmissionState>({
    status: "idle",
  });
  const [validationMessage, setValidationMessage] = useState("");
  const submissionInProgress = useRef(false);
  const formspreeEndpoint = "https://formspree.io/f/xyejereo";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setValidationMessage("");

    if (submission.status === "loading") {
      return;
    }

    const form = event.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      setValidationMessage(
        "Please complete the required fields and provide a valid email address.",
      );
      return;
    }

    if (submissionInProgress.current) {
      return;
    }

    submissionInProgress.current = true;
    const formData = new FormData(form);
    setSubmission({ status: "loading" });

    try {
      const response = await fetch(formspreeEndpoint, {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (!response.ok) {
        submissionInProgress.current = false;
        setSubmission({
          status: "error",
          message:
            "Your enquiry could not be submitted. Your entered details are still in the form; please try again.",
        });
        return;
      }

      setSubmission({
        status: "success",
        message:
          "Your project enquiry was submitted successfully. Thank you.",
      });
      submissionInProgress.current = false;
      form.reset();
    } catch {
      submissionInProgress.current = false;
      setSubmission({
        status: "error",
        message:
          "Your enquiry could not be submitted. Your entered details are still in the form; please check your connection and try again.",
      });
    }
  }

  return (
    <div className="mt-10 border-t border-white/[0.08] pt-8">
      <div className="mb-7">
        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-accent">
          Project enquiry
        </p>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400">
          Share the project requirements and planning details. Required fields
          are marked with an asterisk.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="grid gap-8"
        aria-describedby={
          validationMessage || submission.status !== "idle"
            ? "project-enquiry-status"
            : undefined
        }
      >
        <fieldset className="grid gap-5 border-0 p-0 sm:grid-cols-2">
          <legend className="mb-4 w-full text-sm font-semibold text-slate-100">
            Contact information
          </legend>

          <div>
            <label
              htmlFor="full-name"
              className="text-sm font-medium text-slate-300"
            >
              Full name <span className="text-accent" aria-hidden="true">*</span>
            </label>
            <input
              id="full-name"
              name="fullName"
              type="text"
              required
              autoComplete="name"
              className={fieldClasses}
              placeholder="Full name"
            />
          </div>

          <div>
            <label
              htmlFor="work-email"
              className="text-sm font-medium text-slate-300"
            >
              Work email <span className="text-accent" aria-hidden="true">*</span>
            </label>
            <input
              id="work-email"
              name="workEmail"
              type="email"
              required
              autoComplete="email"
              inputMode="email"
              className={fieldClasses}
              placeholder="you@company.com"
            />
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="organisation"
              className="text-sm font-medium text-slate-300"
            >
              Company / Organisation
              <span className="ml-1 text-xs text-slate-500">(optional)</span>
            </label>
            <input
              id="organisation"
              name="organisation"
              type="text"
              autoComplete="organization"
              className={fieldClasses}
              placeholder="Company or organisation name"
            />
          </div>
        </fieldset>

        <fieldset className="grid gap-5 border-0 p-0">
          <legend className="mb-4 w-full text-sm font-semibold text-slate-100">
            Project requirements
          </legend>

          <div>
            <label
              htmlFor="project-title"
              className="text-sm font-medium text-slate-300"
            >
              Project title <span className="text-accent" aria-hidden="true">*</span>
            </label>
            <input
              id="project-title"
              name="projectTitle"
              type="text"
              required
              className={fieldClasses}
              placeholder="Brief project title"
            />
          </div>

          <div>
            <label
              htmlFor="project-description"
              className="text-sm font-medium text-slate-300"
            >
              Project description / problem statement
              <span className="ml-1 text-accent" aria-hidden="true">*</span>
            </label>
            <textarea
              id="project-description"
              name="projectDescription"
              required
              minLength={30}
              rows={6}
              className={`${fieldClasses} resize-y`}
              placeholder="Describe the requirement, current problem and intended outcome."
            />
            <p className="mt-2 text-xs text-slate-500">
              Minimum 30 characters.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="expected-deliverables"
                className="text-sm font-medium text-slate-300"
              >
                Expected deliverables
                <span className="ml-1 text-xs text-slate-500">(optional)</span>
              </label>
              <textarea
                id="expected-deliverables"
                name="expectedDeliverables"
                rows={4}
                className={`${fieldClasses} resize-y`}
                placeholder="What should be delivered?"
              />
            </div>

            <div>
              <label
                htmlFor="technologies-constraints"
                className="text-sm font-medium text-slate-300"
              >
                Relevant technologies or constraints
                <span className="ml-1 text-xs text-slate-500">(optional)</span>
              </label>
              <textarea
                id="technologies-constraints"
                name="technologiesConstraints"
                rows={4}
                className={`${fieldClasses} resize-y`}
                placeholder="Languages, platforms, integrations or constraints"
              />
            </div>
          </div>
        </fieldset>

        <fieldset className="grid gap-5 border-0 p-0 sm:grid-cols-2">
          <legend className="mb-4 w-full text-sm font-semibold text-slate-100">
            Project planning
          </legend>

          <div>
            <label
              htmlFor="budget-range"
              className="text-sm font-medium text-slate-300"
            >
              Budget range
              <span className="ml-1 text-xs text-slate-500">(optional)</span>
            </label>
            <select
              id="budget-range"
              name="budgetRange"
              defaultValue=""
              className={fieldClasses}
            >
              <option value="">Select a range</option>
              {budgetOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="expected-timeline"
              className="text-sm font-medium text-slate-300"
            >
              Expected timeline
              <span className="ml-1 text-xs text-slate-500">(optional)</span>
            </label>
            <select
              id="expected-timeline"
              name="expectedTimeline"
              defaultValue=""
              className={fieldClasses}
            >
              <option value="">Select a timeline</option>
              {timelineOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        </fieldset>

        <div className="hidden" aria-hidden="true">
          <label htmlFor="company-website">
            Leave this field empty
          </label>
          <input
            id="company-website"
            name="_gotcha"
            type="text"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        {validationMessage ? (
          <p
            id="project-enquiry-status"
            role="alert"
            className="text-sm leading-6 text-rose-300"
          >
            {validationMessage}
          </p>
        ) : submission.status === "success" || submission.status === "error" ? (
          <p
            id="project-enquiry-status"
            role={submission.status === "error" ? "alert" : "status"}
            className={`text-sm leading-6 ${
              submission.status === "success"
                ? "text-accent"
                : "text-rose-300"
            }`}
          >
            {submission.message}
          </p>
        ) : null}

        <div>
          <button
            type="submit"
            disabled={submission.status === "loading"}
            className="inline-flex min-h-12 w-full items-center justify-center rounded-md border border-accent/80 bg-accent px-5 text-sm font-semibold text-[#07110f] transition-colors hover:border-accent hover:bg-[#79d9ff] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
          >
            {submission.status === "loading"
              ? "Submitting..."
              : "Submit Project Enquiry"}
          </button>
        </div>
      </form>
    </div>
  );
}
