export type DiagramId =
  | 'doit-vista-writeback'
  | 'sharepoint-bulk-provisioning'
  | 'acended-inventory-platform'
  | 'nifty-draft-vision-pipeline'
  | 'edge-caddy-cloud-platform'
  | 'doit-project-charter-automation';

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
}

export interface Pillar {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  highlights: string[];
}

export interface CareerEntry {
  organization: string;
  role: string;
  location: string;
  period: string;
  summary: string;
  bullets: string[];
  tags: string[];
}

export interface EducationEntry {
  institution: string;
  credential: string;
  period: string;
  focus: string;
}

export interface SkillGroup {
  domain: string;
  summary: string;
  skills: string[];
}

export interface AdditionalSystem {
  id: string;
  title: string;
  domain: string;
  status: string;
  summary: string;
  highlights: string[];
  stack: string[];
  systemBadges: Array<{ label: string; kind: 'endpoint' | 'repo' | 'environment' }>;
}

export interface ConsultingPillar {
  id: string;
  title: string;
  description: string;
  deliverables: string[];
}

export interface EngagementModel {
  title: string;
  cadence: string;
  description: string;
}

export const siteConfig = {
  name: 'Ignacio Serrano',
  legalName: 'Ignacio Serrano-Gonzalez',
  monogram: 'IS',
  headline: 'Enterprise Data Engineer, M365 / Power Platform Architect & Applied AI Builder',
  shortRole: 'Information Services Specialist II — State of Illinois DoIT',
  location: 'Springfield, Illinois',
  availability: 'Available for senior enterprise roles (Remote & Illinois / Midwest)',
  siteUrl: import.meta.env.PUBLIC_SITE_URL || 'https://ignacioserrano.dev',
  web3FormsKey: import.meta.env.PUBLIC_WEB3FORMS_ACCESS_KEY || '',
  features: {
    enableConsulting: import.meta.env.PUBLIC_ENABLE_CONSULTING === 'true',
  },
  social: {
    linkedin: {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/ignacio-serrano-70624b272',
      handle: 'in/ignacio-serrano-70624b272',
    } satisfies SocialLink,
    github: {
      label: 'GitHub',
      href: 'https://github.com/Bravo656',
      handle: 'github.com/Bravo656',
    } satisfies SocialLink,
    repo: {
      label: 'Site Source',
      href: 'https://github.com/Bravo656/my_Website',
      handle: 'Bravo656/my_Website',
    } satisfies SocialLink,
  },
  credentials: [
    'M.S. Data Analytics (NIU)',
    'Professional Scrum Master I (PSM I)',
    'U.S. Army Veteran',
    'Springfield, IL',
  ],
  pillars: [
    {
      id: 'enterprise-bi',
      eyebrow: '01 / Data & BI Engineering',
      title: 'Semantic Modeling & Enterprise Pipelines',
      description:
        'Connect Azure Data Factory, Azure Databricks (Medallion & Unity Catalog), SQL Server, SAP extracts, and IBM DB2 into version-controlled Power BI semantic models and Dataverse writeback apps.',
      highlights: [
        'DAX, Power Query (M), TMDL & .pbip pipelines',
        'Databricks-connected payroll & fiscal reporting',
        'Embedded Model-Driven Power App writeback',
      ],
    },
    {
      id: 'm365-governance',
      eyebrow: '02 / M365 & Power Platform',
      title: 'Regulated Tenant Governance & Automation',
      description:
        'Administer Microsoft 365 Government Community Cloud (GCC / GCC High) tenants and replace manual provisioning and spreadsheet tracking with audited PnP PowerShell and Power Platform systems.',
      highlights: [
        '200+ SharePoint spoke sites provisioned via PnP PowerShell',
        'ShareGate permission matrices & RBAC audits',
        'Dataverse + Power Automate workflow modernization',
      ],
    },
    {
      id: 'applied-ai-cloud',
      eyebrow: '03 / Applied AI & Cloud Systems',
      title: 'Production Databases & Safe Agentic Workflows',
      description:
        'Design normalized relational ledgers in Oracle Autonomous Database 26ai alongside containerized Python, FastAPI, Next.js, and human-in-the-loop MCP pipelines running on ARM64 cloud infrastructure.',
      highlights: [
        'PL/SQL enforced Weighted Average Cost & BOM integrity',
        'Human-in-the-loop Slack & LangGraph approval gates',
        'Decoupled Docker Compose + Caddy 2 TLS reverse proxy',
      ],
    },
  ] satisfies Pillar[],
  careerHistory: [
    {
      organization: 'State of Illinois — Department of Innovation & Technology (DoIT)',
      role: 'Information Services Specialist II',
      location: 'Springfield, IL',
      period: 'Dec 2023 – Present',
      summary:
        'Administer Microsoft 365 Government Community Cloud (GCC and GCC High) environments while engineering enterprise PowerShell automation, Databricks-connected Power BI reporting, and Power Platform/Dataverse applications.',
      bullets: [
        'Engineered a PnP PowerShell automation suite to bulk-provision and configure 200+ SharePoint Online spoke sites tied to centralized organizational hubs, cutting manual deployment overhead by over 80%.',
        'Built Databricks-connected Power BI dashboards for payroll, fiscal, and budget forecasting reporting—managing semantic models, custom DAX, Power Query (M), TMDL, and Dev/Test/Prod deployment pipelines.',
        'Developed and maintained enterprise data workflows integrating Azure Data Factory, Azure Databricks (Medallion architecture and Unity Catalog), SQL Server (SSMS), SAP data extracts, and IBM DB2.',
        'Architected an automated Project Charter system using SharePoint custom forms and Power Automate (with SMTP milestone notifications), a Dataverse contractor timesheet solution, and an embedded Model-Driven Power App writeback prototype (DoIT-VISTA-Writeback).',
        'Managed enterprise governance, migrations, and compliance across SharePoint Online, Microsoft Teams, OneDrive, Entra ID, Microsoft Purview, ShareGate, Adobe Admin Console, Nintex Cloud, and Copilot Studio.',
      ],
      tags: ['M365 GCC / GCC High', 'Azure Databricks', 'Power BI / TMDL', 'PnP PowerShell', 'Dataverse'],
    },
    {
      organization: 'FigureItOut — Independent E-Commerce & Applied Systems Engineering',
      role: 'Founder, Operator & Lead Systems Engineer',
      location: 'Illinois (Self-Hosted Cloud)',
      period: 'May 2023 – Present',
      summary:
        'Operate a multi-channel e-commerce business while architecting and self-hosting the entire production database, web, API, and multi-agent AI stack that runs daily inventory, accounting, and listing operations.',
      bullets: [
        'Architected a normalized Oracle Cloud Infrastructure (OCI) Autonomous Database 26ai ledger separating raw components, sellable products, Bill of Materials (BOM) kits, and auditable sales transactions with PL/SQL Weighted Average Cost procedures.',
        'Built and deployed a Next.js operations frontend (Acended), FastAPI services with least-privilege database roles, and GitHub Actions CI/CD pipelines.',
        'Engineered nifty-draft, a containerized Python/Docker multi-modal vision and MCP listing pipeline with Slack human-in-the-loop SKU approval gates and draft-first safety rails.',
      ],
      tags: ['OCI Autonomous DB', 'PL/SQL', 'Next.js & FastAPI', 'Python & MCP', 'Docker / Caddy 2'],
    },
    {
      organization: 'America Works of Illinois',
      role: 'Administrative & Outreach Assistant (Veteran Reintegration Program)',
      location: 'Chicago, IL',
      period: 'Dec 2022 – Dec 2023',
      summary:
        'Managed confidential client records and regulatory compliance reporting under a federal veteran reintegration program.',
      bullets: [
        'Maintained confidential participant records in Salesforce CRM in alignment with strict privacy and audit standards.',
        'Audited client rosters and generated quarterly compliance reports for the U.S. Department of Labor while coordinating with local veteran assistance centers.',
      ],
      tags: ['Salesforce CRM', 'Compliance Reporting', 'Data Integrity'],
    },
    {
      organization: 'Rocket Mortgage',
      role: 'Mortgage Loan Originator',
      location: 'Remote',
      period: 'Feb 2022 – Oct 2022',
      summary:
        'Passed the SAFE exam and maintained active mortgage origination licensure across 13+ states.',
      bullets: [
        'Executed fiduciary and regulatory pre-qualification reviews across high-volume client pipelines while balancing risk and client outcomes.',
        'Built structured multi-channel follow-up workflows and resolved complex documentation requirements.',
      ],
      tags: ['Regulatory Compliance', 'Pipeline Management', 'Client Advisory'],
    },
    {
      organization: 'SASED Southeast Alternative School',
      role: 'Special Education Paraprofessional',
      location: 'Naperville, IL',
      period: 'Aug 2021 – Feb 2022',
      summary:
        'Partnered directly with a Board Certified Behavior Analyst (BCBA) on structured behavioral data collection and individualized instruction.',
      bullets: [
        'Captured consistent, quantitative behavioral observation logs in real time to inform individualized intervention plans.',
      ],
      tags: ['Structured Data Collection', 'Communication'],
    },
    {
      organization: 'United States Army',
      role: 'Specialist (E-4) — Transportation & Supply Logistics',
      location: 'Fort Campbell, KY',
      period: 'Sep 2015 – Feb 2019',
      summary:
        'Coordinated specialized supply logistics and convoy movements under high-pressure operational conditions with strict regulatory compliance and property accountability.',
      bullets: [
        'Executed hazardous material handling, supply accountability, and convoy logistics under strict safety standards.',
        'Trained and mentored junior soldiers on operational readiness and safety procedures.',
        'Honors: Army Commendation Medal, Army Achievement Medal, National Defense Service Medal, Good Conduct Medal, Air Assault Badge.',
      ],
      tags: ['Operations & Logistics', 'Safety Governance', 'Documentation'],
    },
  ] satisfies CareerEntry[],
  education: [
    {
      institution: 'Northern Illinois University',
      credential: 'Master of Science (M.S.) in Data Analytics',
      period: 'Jan 2023 – Dec 2024',
      focus:
        'DBMS & SQL Systems, Business Intelligence Applications, Machine Learning & Predictive Analytics, Big Data Analytics, Applied Statistics, Text Mining, Data Visualization, Project Management.',
    },
    {
      institution: 'Aurora University',
      credential: 'Bachelor of Arts (B.A.) in Psychology',
      period: 'Jan 2019 – Aug 2021',
      focus:
        'Research Methods, Statistics in Behavioral Science, Digital & Cyber Investigations.',
    },
  ] satisfies EducationEntry[],
  certifications: [
    {
      name: 'Professional Scrum Master I (PSM I)',
      issuer: 'Scrum.org',
      issued: 'Dec 2024',
    },
    {
      name: 'Software Development Life Cycle (SDLC)',
      issuer: 'Foundational Technical Certification',
      issued: 'Completed',
    },
    {
      name: 'Computer Science Principles (Programming, Digital Information, The Internet)',
      issuer: 'Foundational Technical Certification',
      issued: 'Completed',
    },
    {
      name: 'HTML Essential Training',
      issuer: 'Foundational Technical Certification',
      issued: 'Completed',
    },
  ],
  skillGroups: [
    {
      domain: 'Data Engineering, BI & Analytics',
      summary: 'Enterprise semantic models, warehouse pipelines, and relational analytics.',
      skills: [
        'Power BI (DAX, Power Query M, TMDL, .pbip)',
        'Power BI Deployment Pipelines & Report Builder',
        'Azure Databricks (Medallion & Unity Catalog)',
        'Azure Data Factory',
        'SQL & PL/SQL (Stored Procedures, Triggers, Views)',
        'Star Schema / Kimball Modeling',
        'Python (Pandas, NumPy, Matplotlib)',
        'SAP Data Extracts & IBM DB2',
        'SAS & Tableau',
      ],
    },
    {
      domain: 'Microsoft 365 & Power Platform',
      summary: 'Government Community Cloud governance, automation, and low-code apps.',
      skills: [
        'M365 GCC & GCC High Administration',
        'SharePoint Online (Hub & Spoke Architecture)',
        'PnP PowerShell Automation',
        'Power Apps (Canvas & Model-Driven)',
        'Microsoft Dataverse',
        'Power Automate',
        'ShareGate Permission Matrices',
        'Entra ID & Microsoft Purview',
        'Microsoft Teams, OneDrive, Copilot Studio & Nintex Cloud',
      ],
    },
    {
      domain: 'Cloud, Databases & DevOps',
      summary: 'Self-hosted ARM64 Linux infrastructure, relational DBs, and CI/CD.',
      skills: [
        'Oracle Cloud Infrastructure (OCI Autonomous DB 26ai)',
        'OCI Ampere ARM Compute & Oracle APEX',
        'SQL Server (SSMS) & MySQL',
        'Google Cloud Platform (Cloud Storage, Cloud Run, Apps Script)',
        'Docker & Docker Compose',
        'Caddy 2 Reverse Proxy (Automatic TLS / HTTP/3)',
        'Linux (Ubuntu / WSL2) & Bash/Zsh',
        'Git & GitHub Actions CI/CD',
      ],
    },
    {
      domain: 'Software Engineering & Applied AI',
      summary: 'Full-stack applications, multi-agent orchestration, and MCP integrations.',
      skills: [
        'Python (uv, FastAPI, pyproject.toml)',
        'TypeScript / Next.js / Node.js',
        'C# / .NET',
        'LangGraph (StateGraph, interrupt() Gates, Checkpointers)',
        'Model Context Protocol (MCP) Servers & Adapters',
        'Multi-Modal Vision Pipelines (Gemini, DeepSeek)',
        'Slack Events API & eBay Sell APIs',
      ],
    },
    {
      domain: 'Operations, Security & Delivery',
      summary: 'Disciplined execution, access auditing, and domain accounting.',
      skills: [
        'Agile / Scrum Delivery (PSM I)',
        'RBAC & Access Governance Auditing',
        'Technical Runbooks & Architecture Documentation',
        'Human-in-the-Loop Safety Rails & Dry-Run Testing',
        'E-Commerce Inventory & BOM / WAC Accounting',
      ],
    },
  ] satisfies SkillGroup[],
  engineeringPrinciples: [
    {
      title: 'Safety Rails Before Production Writes',
      description:
        'Automation should pause before irreversible side effects. From dry-run flags in PnP PowerShell scripts to Slack approval gates and $1.00 unpublished marketplace drafts, every pipeline builds in human verification.',
    },
    {
      title: 'Database-Enforced Integrity',
      description:
        'Application layers come and go; relational schemas endure. Enforcing Weighted Average Cost, BOM composition, and cost-at-sale snapshots inside PL/SQL procedures and least-privilege DB roles prevents drift across tools.',
    },
    {
      title: 'Full-Stack Visibility Without Bloat',
      description:
        'Understanding the path from SQL DDLs and reverse-proxy TLS rules to frontend UX keeps systems debuggable by a single maintainer or a small team—backed by crisp Markdown runbooks.',
    },
  ],
  additionalSystems: [
    {
      id: 'mtg-tcgplayer-lister',
      title: 'mtg-tcgplayer-lister — Collectible Card Listing Utility',
      domain: 'Web Application / E-Commerce Tooling',
      status: 'Production Self-Hosted',
      summary:
        'Containerized static web utility streamlining Magic: The Gathering inventory preparation and TCGplayer listing workflows, deployed behind the shared Caddy 2 edge proxy with dedicated healthchecks.',
      highlights: [
        'Isolated Docker Compose stack connected to the shared external edge bridge network with zero exposed host ports.',
        'Standardizes card condition, pricing prep, and CSV export workflows for multi-channel inventory intake.',
      ],
      stack: ['Web Frontend', 'Docker', 'Caddy 2'],
      systemBadges: [
        { label: 'mtg.figureitoutsolutions.tech (Non-Public App Endpoint)', kind: 'endpoint' },
      ],
    },
    {
      id: 'langgraph-ebay-mcp',
      title: 'LangGraph + eBay MCP Agentic Listing Architecture',
      domain: 'Agentic AI Systems / Marketplace APIs',
      status: 'Active R&D',
      summary:
        'Stateful Python LangGraph (StateGraph, TypedDict state schemas) workflow wired to eBay Sell APIs via MultiServerMCPClient, scoping tool subsets to keep LLM context lean.',
      highlights: [
        'Restricts active MCP tools strictly to inventory and taxonomy scopes rather than exposing full account surfaces.',
        'Enforces a mandatory LangGraph interrupt() checkpoint so a human approves payload fields before any write or publish call executes.',
      ],
      stack: ['Python', 'LangGraph', 'langchain-mcp-adapters', 'eBay Sell APIs / MCP'],
      systemBadges: [
        { label: 'Active R&D Architecture', kind: 'environment' },
      ],
    },
    {
      id: 'custom-ai-ops-skills',
      title: 'Custom AI Developer & IT Operations Skills',
      domain: 'Developer Productivity / AI-Assisted Engineering',
      status: 'Internal Tooling',
      summary:
        'Reusable workflow skills and structured prompts engineered to standardize incident diagnostics, code/infra handoffs, and multi-angle repository audits.',
      highlights: [
        'IT Ticket Troubleshooter: produces ranked root-cause hypotheses, verification steps, and clear end-user communication.',
        'Session Technical Debrief & Read-Only Repo Audit Framework: evaluates architecture, DBA integrity, API resilience, and DevSecOps posture.',
      ],
      stack: ['Structured Prompt Engineering', 'Agentic Skills', 'Runbook Automation'],
      systemBadges: [
        { label: 'Developer & IT Ops Tooling', kind: 'environment' },
      ],
    },
  ] satisfies AdditionalSystem[],
  consulting: {
    pillars: [
      {
        id: 'bi-analytics',
        title: 'Business Intelligence, Power BI & Analytics Engineering',
        description:
          'Turn fragmented operational databases into governed, version-controlled semantic models and decision-ready executive reporting.',
        deliverables: [
          'Semantic model architecture & DAX / Power Query M optimization (Star Schema)',
          'Version-controlled Power BI workflows (.pbip, TMDL, Dev/Test/Prod pipelines)',
          'SQL Server, Oracle, Azure Databricks, or cloud data integration',
          'Embedded Power App writeback solutions for reconciliation and planning',
        ],
      },
      {
        id: 'm365-power-platform',
        title: 'Microsoft 365 Governance, SharePoint & Power Platform Automation',
        description:
          'Standardize SharePoint architectures, eliminate permission sprawl, and replace manual spreadsheet workflows with resilient Power Platform tools.',
        deliverables: [
          'SharePoint Online hub-and-spoke design & regulated/GCC best practices',
          'PnP PowerShell bulk provisioning, migrations, and recurring admin automation',
          'ShareGate access-matrix audits and RBAC remediation',
          'Custom Canvas & Model-Driven Power Apps, Dataverse schemas, and Power Automate flows',
        ],
      },
      {
        id: 'applied-ai',
        title: 'Applied AI Workflows & Human-in-the-Loop Automation',
        description:
          'Build practical multi-agent and vision pipelines with strict human-in-the-loop approval gates and draft-first safety rails.',
        deliverables: [
          'Stateful agentic pipelines using Python, LangGraph, and MCP integrations',
          'Multi-modal vision and document/photo ingestion outputting validated schemas',
          'Slack or Microsoft Teams interactive approval checkpoints before mutations',
          'Internal IT triage, runbook, and documentation assistants',
        ],
      },
      {
        id: 'cloud-ecommerce',
        title: 'E-Commerce Operations & Custom Cloud Backend Systems',
        description:
          'Engineer reliable relational inventory/COGS ledgers and lightweight containerized deployments built for solo or small-team maintainability.',
        deliverables: [
          'Relational inventory, BOM, and Weighted Average Cost (WAC) database schemas',
          'Marketplace API integrations, SKU normalization, and channel sync',
          'Docker Compose + Caddy 2 automatic HTTPS deployments & GitHub Actions CI/CD',
        ],
      },
    ] satisfies ConsultingPillar[],
    engagementModels: [
      {
        title: 'System & Architecture Audit',
        cadence: 'Fixed-Scope Review',
        description:
          'Targeted evaluation of an existing Power BI semantic model, M365/SharePoint tenant, or database/application codebase—delivering a candid health report and phased remediation roadmap.',
      },
      {
        title: 'Focused Build / Automation Sprint',
        cadence: '2–4 Weeks',
        description:
          'End-to-end delivery of a scoped dashboard, Power Platform writeback app, PnP PowerShell automation suite, or human-in-the-loop AI workflow with documentation and clean handoff.',
      },
      {
        title: 'Fractional Advisory & Retainer',
        cadence: 'Ongoing Support',
        description:
          'Recurring architectural guidance, semantic modeling oversight, governance reviews, and iterative automation delivery alongside internal teams.',
      },
    ] satisfies EngagementModel[],
  },
} as const;
