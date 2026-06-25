import {
  Braces,
  CloudCog,
  Code2,
  FileSearch,
  Fingerprint,
  Globe2,
  Layers3,
  Microscope,
  Network,
  RadioTower,
  RefreshCw,
  Search,
  ShieldCheck,
  Smartphone,
  Target,
  TestTube2,
  Workflow
} from "lucide-react";

export const navItems = [
  { href: "/services", label: "Services" },
  { href: "/methodology", label: "Methodology" },
  { href: "/research", label: "Research" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" }
];

export const services = [
  {
    title: "Web Application Penetration Testing",
    icon: Globe2,
    summary:
      "Manual assessment of modern web applications across authentication, authorization, business logic, client-side exposure and server-side attack paths.",
    details:
      "Testing is guided by OWASP Top 10 while going deeper into access control, workflow abuse, file upload handling, XSS, SQL injection, SSRF, race conditions and real business impact."
  },
  {
    title: "API Security Testing",
    icon: Braces,
    summary:
      "Focused review of REST, GraphQL and service-to-service APIs where subtle authorization and data exposure flaws often live.",
    details:
      "Assessments cover OWASP API Security risks, object-level authorization, authentication flows, mass assignment, rate limiting, schema assumptions and abuse cases."
  },
  {
    title: "Cloud Security Reviews",
    icon: CloudCog,
    summary:
      "Practical review of cloud environments, identity boundaries, storage exposure, network posture and deployment pipelines.",
    details:
      "The work focuses on cloud misconfiguration, over-permissive IAM, exposed services, secret handling, lateral movement paths and controls that reduce operational risk."
  },
  {
    title: "Mobile Application Security",
    icon: Smartphone,
    summary:
      "Mobile application testing for iOS and Android apps, supporting APIs and client-side trust boundaries.",
    details:
      "Coverage includes local data storage, transport security, authentication, authorization, reverse engineering resistance and interaction with backend APIs."
  },
  {
    title: "Security Architecture Review",
    icon: Workflow,
    summary:
      "Threat-led design review for products, platforms and security-sensitive features before implementation risk becomes expensive.",
    details:
      "Reviews examine trust boundaries, identity flows, data sensitivity, abuse scenarios, operational dependencies and pragmatic hardening recommendations."
  },
  {
    title: "Source Code Review",
    icon: Code2,
    summary:
      "Targeted manual source review to identify vulnerabilities that scanners miss, especially in authorization, data flow and business logic.",
    details:
      "Review scope can include authentication, authorization, injection paths, SSRF, file handling, cryptography use, race conditions and security-critical code paths."
  }
];

export const methodology = [
  {
    title: "Reconnaissance",
    icon: Search,
    body: "Understand the application, exposed systems, roles, integrations, technology stack and operational context before testing begins."
  },
  {
    title: "Threat Modelling",
    icon: Network,
    body: "Map assets, trust boundaries, abuse cases and likely attacker objectives to focus testing on realistic risk."
  },
  {
    title: "Attack Surface Analysis",
    icon: Layers3,
    body: "Identify reachable functionality, APIs, identities, cloud services, file flows and high-value transaction paths."
  },
  {
    title: "Manual Testing",
    icon: TestTube2,
    body: "Use manual techniques, targeted tooling and adversarial thinking to validate vulnerabilities and chain issues into practical attack paths."
  },
  {
    title: "Impact Validation",
    icon: Target,
    body: "Verify exploitability, business impact and technical preconditions without overstating risk or disrupting production systems."
  },
  {
    title: "Reporting",
    icon: FileSearch,
    body: "Deliver clear findings with evidence, affected assets, exploit narrative, severity rationale and actionable remediation guidance."
  },
  {
    title: "Retesting",
    icon: RefreshCw,
    body: "Revalidate fixes, confirm residual risk and help teams close the loop with confidence."
  }
];

export const researchItems = [
  {
    title: "Bug Bounty Experience",
    icon: Target,
    body: "Practical experience finding and responsibly reporting vulnerabilities across real-world applications and modern attack surfaces."
  },
  {
    title: "Responsible Disclosure",
    icon: ShieldCheck,
    body: "Coordinated disclosure practices that prioritize user safety, vendor remediation and accurate technical communication."
  },
  {
    title: "Security Research",
    icon: Microscope,
    body: "Ongoing vulnerability research across web, API, cloud and product security topics."
  },
  {
    title: "CVE Research and Publication",
    icon: Fingerprint,
    body: "Research workflows for identifying, validating and documenting vulnerabilities suitable for public advisory processes."
  },
  {
    title: "Technical Write-ups",
    icon: RadioTower,
    body: "Detailed articles and engineering notes are planned for future publication."
  }
];
