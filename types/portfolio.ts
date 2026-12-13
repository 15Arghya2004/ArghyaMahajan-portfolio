export type ProjectCategory =
  | "Security Platform"
  | "Network Security"
  | "DevSecOps"
  | "Cryptography"
  | "Software Development";

export type ProjectStatus =
  | "In Development"
  | "Implemented"
  | "Archived";

export type ProjectKind =
  | "Personal Project"
  | "Internship Work"
  | "Educational Lab";

export type ProjectClassification = "Featured" | "Supporting";

export type SkillCategory = {
  index: string;
  title: string;
  skills: readonly string[];
};

export type TechnologyCategory =
  | "Language"
  | "Framework"
  | "Security"
  | "Infrastructure"
  | "Data"
  | "Testing"
  | "Frontend";

export type Technology = {
  name: string;
  category: TechnologyCategory;
};

export type EvidenceType =
  | "README"
  | "Source"
  | "Test"
  | "CI"
  | "Artifact";

export type Evidence = {
  label: string;
  url: string;
  type: EvidenceType;
};

export type VerificationNote = {
  summary: string;
  level:
    | "Source Inspected"
    | "README Reported"
    | "Independently Tested"
    | "Not Tested";
};

export type Project = {
  id: string;
  title: string;
  repositoryName: string;
  repositoryUrl: string;
  category: ProjectCategory;
  classification: ProjectClassification;
  status: ProjectStatus;
  kind: ProjectKind;
  summary: string;
  implementedFeatures: readonly string[];
  architecture: readonly string[];
  technologies: readonly Technology[];
  testing: VerificationNote;
  limitations: readonly string[];
  evidence: readonly Evidence[];
};

export type ContactConfig = {
  email: string;
  phoneDisplay: string;
  whatsappUrl: string;
  telUrl: string;
};
