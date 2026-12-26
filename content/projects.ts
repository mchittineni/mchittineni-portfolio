// Repositories and the language palette used to render their composition.
export const langColors: Record<string, string> = {
  Python: '#3572A5',
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  HCL: '#844FBA',
  HTML: '#e34c26',
  CSS: '#563d7c',
  Shell: '#89e051',
  Makefile: '#427819',
  Dockerfile: '#384d54',
  Batchfile: '#C1F12E',
  TeX: '#3D6117',
  'Open Policy Agent': '#7d9199',
  'Jupyter Notebook': '#DA5B0B',
  Mermaid: '#ff3670',
  Vue: '#41b883',
  Astro: '#ff5a03',
}

export const projectCategories = [
  'All',
  'Guides & Learning',
  'Cloud & Platform Tooling',
  'Data & Maps',
]

export const highlights = [
  {
    title: 'Multi-Cloud Terraform IaC',
    badge: 'Kubernetes & IaC',
    description: '25+ reusable modules · AWS & GCP · remote state · Checkov & tfsec validation',
  },
  {
    title: 'Managed GKE Platform',
    badge: 'Platform Engineering',
    description: 'Snowflake & Databricks · 99.9% uptime · −25% compute waste',
  },
  {
    title: 'Databricks Data Platform',
    badge: 'Data Governance',
    description: 'Unity Catalog · workspace policies · automated job orchestration',
  },
  {
    title: 'Agentic AI & MCP Tooling',
    badge: 'GenAI Engineering',
    description: 'Claude API · OpenAI · Model Context Protocol (MCP) · Bedrock + Vertex AI',
  },
]

export interface Project {
  name: string
  /** GitHub stars when this list was last refreshed. Sets the order; not displayed. */
  stars: number
  category: string
  icon: string
  description: string
  githubUrl: string
  liveUrl?: string
  private?: boolean
  languages: { name: string; percentage: number }[]
}

/** Most-starred first. Stars and languages last refreshed 2026-12-26. */
export const projects: Project[] = [
  {
    name: 'Ultimate DevOps Guide',
    stars: 75,
    category: 'Guides & Learning',
    icon: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253',
    description:
      '800+ DevOps, SRE, DevSecOps, cloud and platform engineering interview questions across 40 topics, covering AWS, Azure and Google Cloud. Each has a short answer, in-depth detail, a runnable example and interview tips, with a 3D knowledge graph, a practice quiz and landing pages in 13 languages.',
    githubUrl: 'https://github.com/mchittineni/ultimate-devops-guide',
    liveUrl: 'https://mchittineni.github.io/ultimate-devops-guide/',
    languages: [{ name: 'Python', percentage: 100 }],
  },
  {
    name: 'Ultimate AI Engineering Guide',
    stars: 37,
    category: 'Guides & Learning',
    icon: 'M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
    description:
      '200+ interview questions across 10 topics: GenAI, LLMs, agentic AI, applied AI, LLMOps, AI platforms, AI systems architecture and forward deployed engineering. Each has a short answer, in-depth detail, a worked example and interview tips.',
    githubUrl: 'https://github.com/mchittineni/ultimate-ai-engineering-guide',
    liveUrl: 'https://mchittineni.github.io/ultimate-ai-engineering-guide/',
    languages: [{ name: 'Python', percentage: 100 }],
  },
  {
    name: 'FDE from Scratch',
    stars: 13,
    category: 'Guides & Learning',
    icon: 'M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
    description:
      'A free, open-source field guide to becoming a Forward Deployed Engineer: learning tracks by experience level, hands-on labs, a vetted resource library and company interview playbooks. Progress stays in the browser, with no accounts.',
    githubUrl: 'https://github.com/mchittineni/fde-from-scratch',
    liveUrl: 'https://mchittineni.github.io/fde-from-scratch/',
    languages: [
      { name: 'JavaScript', percentage: 85.7 },
      { name: 'CSS', percentage: 13.6 },
      { name: 'HTML', percentage: 0.7 },
    ],
  },
  {
    name: 'Ultimate Platform Engineering Guide',
    stars: 7,
    category: 'Guides & Learning',
    icon: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253',
    description:
      '260+ platform engineering interview questions across 20 topics, including Kubernetes, GitOps, Backstage, Crossplane, multi-tenancy, policy-as-code and FinOps. Each has a short answer, in-depth detail, a worked example and interview tips, plus a knowledge graph of the concepts they share.',
    githubUrl: 'https://github.com/mchittineni/ultimate-platform-engineering-guide',
    liveUrl: 'https://mchittineni.github.io/ultimate-platform-engineering-guide/',
    languages: [{ name: 'Python', percentage: 100 }],
  },
  {
    name: 'India Village Finder',
    stars: 4,
    category: 'Data & Maps',
    icon: 'M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7',
    description:
      'Interactive maps & search for Indian villages. Administrative hierarchies (LGD data) integrated with live market prices, farm schemes & soil profiles, covering Hindi, Telugu, Tamil, Kannada and Urdu.',
    githubUrl: 'https://github.com/mchittineni/india-village-finder',
    liveUrl: 'https://mchittineni.github.io/india-village-finder/',
    languages: [
      { name: 'JavaScript', percentage: 60.6 },
      { name: 'Python', percentage: 31.2 },
      { name: 'HTML', percentage: 4.4 },
      { name: 'CSS', percentage: 3.8 },
    ],
  },
  {
    name: 'IaCSecBench',
    stars: 2,
    category: 'Cloud & Platform Tooling',
    icon: 'M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z',
    description:
      'An open framework and empirical benchmark for evaluating Infrastructure-as-Code security gates. 56 labelled Terraform cases (30 vulnerable, 26 compliant) exercise all 26 canonical controls against static analysis tools, policy engines and secret detection. Every published figure is generated from recorded scanner output.',
    githubUrl: 'https://github.com/mchittineni/iacsecbench',
    liveUrl: 'https://mchittineni.github.io/iacsecbench/',
    languages: [
      { name: 'Python', percentage: 52.9 },
      { name: 'HCL', percentage: 25.9 },
      { name: 'TeX', percentage: 16.5 },
      { name: 'Open Policy Agent', percentage: 2.2 },
      { name: 'Makefile', percentage: 1.2 },
      { name: 'Shell', percentage: 0.7 },
    ],
  },
  {
    name: 'tf-arch Diagram Generator',
    stars: 2,
    category: 'Cloud & Platform Tooling',
    icon: 'M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z',
    description:
      'Turn any Terraform plan into an interactive cloud architecture diagram for AWS, Google Cloud and Azure. Ships as a CLI, a browser viewer and an npm library, with a Homebrew tap for one-command install.',
    githubUrl: 'https://github.com/mchittineni/tf-arch-diagram-generator',
    liveUrl: 'https://mchittineni.github.io/tf-arch-diagram-generator/',
    languages: [
      { name: 'JavaScript', percentage: 91.3 },
      { name: 'CSS', percentage: 4.3 },
      { name: 'Python', percentage: 4.1 },
    ],
  },
  {
    name: 'Cloud & Platform Skills',
    stars: 2,
    category: 'Cloud & Platform Tooling',
    icon: 'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z',
    description:
      '40+ eval-gated agent skills for Cloud, Platform, SRE, Security and FinOps work. Every skill is gated by its own eval suite and stays portable across Claude Code, Antigravity/Gemini, Codex, Cursor and Copilot.',
    githubUrl: 'https://github.com/mchittineni/cloud-platform-skills',
    liveUrl: 'https://mchittineni.github.io/cloud-platform-skills/',
    languages: [
      { name: 'Python', percentage: 94.1 },
      { name: 'Makefile', percentage: 3.4 },
      { name: 'Shell', percentage: 2.5 },
    ],
  },
  {
    name: 'Repo Radar',
    stars: 2,
    category: 'Cloud & Platform Tooling',
    icon: 'M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z',
    description:
      'A self-updating GitHub dashboard. Discovers every repository you own, then renders stars, CI status, commits, activity and language mix straight into README.md on a schedule, with just a GitHub Actions job and the GitHub API.',
    githubUrl: 'https://github.com/mchittineni/repo-radar',
    languages: [
      { name: 'Python', percentage: 93.6 },
      { name: 'Shell', percentage: 6.4 },
    ],
  },
  {
    name: 'Bengaluru Traffic',
    stars: 1,
    category: 'Data & Maps',
    icon: 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6',
    description:
      'Traffic modelling for Bengaluru’s Outer Ring Road: bottleneck detection, travel-time forecasting with rain, and a congestion-aware routing simulation. The live 3D viewer compares three routing rules on synthetic demand.',
    githubUrl: 'https://github.com/mchittineni/bengaluru-traffic',
    liveUrl: 'https://mchittineni.github.io/bengaluru-traffic/',
    languages: [
      { name: 'Python', percentage: 74.6 },
      { name: 'JavaScript', percentage: 15.1 },
      { name: 'HTML', percentage: 6.1 },
      { name: 'HCL', percentage: 4.3 },
    ],
  },
  {
    name: 'CertOps',
    stars: 1,
    category: 'Guides & Learning',
    icon: 'M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z',
    description:
      'Certification practice for cloud, DevOps, Kubernetes, platform, FinOps and security engineers, with exam simulation, adaptive difficulty and spaced-repetition flashcards. Covers 37 live certifications, including AWS, Azure, Google Cloud, CNCF and HashiCorp.',
    githubUrl: 'https://github.com/mchittineni/certops',
    liveUrl: 'https://mchittineni.github.io/certops/',
    languages: [{ name: 'JavaScript', percentage: 99.9 }],
  },
  {
    name: 'Real DevOps Interviews',
    stars: 0,
    category: 'Guides & Learning',
    icon: 'M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z',
    description:
      '153 real DevOps, SRE and cloud interviews from 85 companies, with the questions recorded as they were asked. Browse by company or topic on a searchable website.',
    githubUrl: 'https://github.com/mchittineni/real-devops-interviews',
    liveUrl: 'https://mchittineni.github.io/real-devops-interviews/',
    languages: [{ name: 'Python', percentage: 100 }],
  },
  {
    name: 'Tariff Beacon',
    stars: 0,
    category: 'Data & Maps',
    icon: 'M13 10V3L4 14h7v7l9-11h-7z',
    description:
      'An open-source tracker for UK energy tariffs, in early development. The aim is up-to-date rates across suppliers and switching recommendations based on your needs.',
    githubUrl: 'https://github.com/mchittineni/tariff-beacon',
    languages: [
      { name: 'TypeScript', percentage: 88.8 },
      { name: 'Astro', percentage: 6.8 },
      { name: 'JavaScript', percentage: 1.9 },
      { name: 'CSS', percentage: 1.5 },
      { name: 'Shell', percentage: 0.9 },
    ],
  },
  {
    name: 'Issue Radar',
    stars: 0,
    category: 'Cloud & Platform Tooling',
    icon: 'M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9',
    description:
      'Tracks every issue you have raised on public open-source projects. Detects replies, closes, labels and linked fixes on a schedule, and reports where each issue stands straight into README.md.',
    githubUrl: 'https://github.com/mchittineni/issue-radar',
    languages: [
      { name: 'Python', percentage: 98.7 },
      { name: 'Shell', percentage: 1.3 },
    ],
  },
]
