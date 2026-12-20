export interface CaseStudy {
  /** One-paragraph problem / context. */
  context: string;
  /** My role on the engagement. */
  role: string;
  /** Key architecture decisions and building blocks. */
  architecture: string[];
  /** Headline metrics (only figures that are on the resume). */
  metrics: { value: string; label: string }[];
  /** Public links (GitHub, write-ups). Leave empty for confidential enterprise work. */
  links?: { label: string; href: string }[];
  /** Optional honest-limitations note (used by personal projects). */
  limitations?: string;
}

export interface ShowcaseProject {
  title: string;
  company: string;
  domain: string;
  description: string;
  highlights: string[];
  stack: string[];
  /** Public GitHub repository, shown on the card (personal projects). */
  repoUrl?: string;
  caseStudy: CaseStudy;
}

export const showcaseProjects: ShowcaseProject[] = [
  {
    title: 'Smart Platform',
    company: 'Morgan Stanley',
    domain: 'GenAI · Document Intelligence',
    description:
      'AI-driven process automation platform for intelligent document extraction, classification and downstream workflow orchestration across global operations.',
    highlights: ['LLM + RAG pipelines', 'Similarity search at scale', 'Real-time analytics'],
    stack: ['Python', 'FastAPI', 'GenAI', 'LangChain', 'Redis', 'React'],
    caseStudy: {
      context:
        'Global operations teams handled high volumes of documents and requests manually. The goal was to take GenAI automation from 0-to-1 into production in a regulated financial environment, partnering with stakeholders across India, the US and Europe.',
      role: 'Software Engineering Lead — architecture, delivery and stakeholder partnership, leading a 4–5 engineer pod within a 12–15 engineer global group.',
      architecture: [
        'Agentic workflows combining tool/function-calling components with prompt-engineered entity and intent recognition.',
        'Structured output schemas to keep LLM responses machine-verifiable and safe to hand to downstream systems.',
        'Redis and Elasticsearch indices tuned for low-latency similarity search over historical case data, grounding LLM outputs to reduce hallucination.',
        'Java/Spring Boot and Python (FastAPI) microservices integrated with Microsoft D365, Power Platform and core operational pipelines.',
        'Jenkins / GitHub Actions CI/CD with automated test gating and a secure-coding checklist for AI-assisted code.',
      ],
      metrics: [
        { value: '44K+', label: 'engineering hours saved annually' },
        { value: '3 regions', label: 'India, US and Europe stakeholders' },
        { value: '12–15', label: 'engineer global group' },
      ],
    },
  },
  {
    title: 'Inbox Manager',
    company: 'Morgan Stanley',
    domain: 'NLP · Email Automation',
    description:
      'Intelligent email processing engine that parses, classifies and routes operational mail in real time — cutting manual handling time by 40%.',
    highlights: ['Intent & entity recognition', 'Sentiment analysis', 'EWS integration'],
    stack: ['Python', 'Java', 'Spring Boot', 'NLP', 'Kafka'],
    caseStudy: {
      context:
        'Operational mailboxes were a manual bottleneck: every email had to be read, understood, classified and routed by a person. Inbox Manager automates that path end to end.',
      role: 'Software Engineering Lead — designed the AI pipeline and service architecture, and led the pod that shipped it.',
      architecture: [
        'Prompt-engineered intent and entity-recognition models extract what each email is asking for.',
        'Similarity-search grounding over historical cases (Redis / Elasticsearch) supports classification and improves accuracy.',
        'NLP and GenAI components for sentiment analysis and document summarization alongside anomaly detection.',
        'Exchange Web Services (EWS) integration for mailbox access; Kafka-based event flow between services.',
        'Java/Spring Boot and Python (FastAPI) microservices behind the pipeline.',
      ],
      metrics: [
        { value: '40%', label: 'reduction in email processing time' },
        { value: '44K+', label: 'engineering hours saved annually (with Smart Platform)' },
        { value: '40–50%', label: 'operational efficiency gain' },
      ],
    },
  },
  {
    title: 'DocXpress',
    company: 'JPMorgan Chase & Co.',
    domain: 'OCR · Digitization',
    description:
      'FX document automation suite using OCR and structured extraction to digitize high-volume operations workflows in a regulated environment.',
    highlights: ['OCR pipelines', 'Workflow automation', 'Audit-ready logging'],
    stack: ['Java', 'Spring Boot', 'Angular', 'MarkLogic'],
    caseStudy: {
      context:
        'Global back-office teams processed FX documents by hand. DocXpress digitized and automated that processing across digitization, fraud and risk-management workstreams.',
      role: 'Application Developer / Associate — owned end-to-end solution delivery across a 9-engineer global team.',
      architecture: [
        'Java/J2EE OCR modules that turn FX documents into structured data.',
        'Spring Boot backend services with Elasticsearch retrieval for fast document search.',
        'Responsive ExtJS and Angular front ends for operations users.',
        'Stakeholder impact analysis and Agile delivery across distributed engineering and operations teams.',
      ],
      metrics: [
        { value: '9', label: 'engineer global team' },
        { value: '3', label: 'workstreams: digitization, fraud, risk' },
      ],
    },
  },
  {
    title: 'SAFEKEY',
    company: 'Infosys · American Express',
    domain: 'Cards & Payments · Fraud',
    description:
      'Secure authentication platform for card transactions with fraud-prevention checks integrated into the payment authorization flow.',
    highlights: ['3-D Secure flows', 'Risk evaluation', 'High-availability APIs'],
    stack: ['Java', 'J2EE', 'Spring MVC', 'SOAP', 'REST'],
    caseStudy: {
      context:
        'The American Express SAFEKEY Cards & Payments platform needed client-facing authentication and risk modules that could support real-time transaction risk decisions.',
      role: 'Systems Engineer / Senior Systems Engineer — delivered client-facing authentication and risk modules.',
      architecture: [
        'Authentication and risk-evaluation modules wired into the payment authorization flow.',
        'Core Java / J2EE services exposed over SOAP and REST enterprise integrations.',
        'Design specifications authored for the full SDLC, with mentoring of junior developers.',
      ],
      metrics: [{ value: '12', label: 'engineer team' }],
    },
  },
  {
    title: 'CADENCE',
    company: 'Infosys',
    domain: 'AML · Risk Management',
    description:
      'Anti-money-laundering platform with credit risk scoring and case management to detect suspicious activity across customer portfolios.',
    highlights: ['Credit risk scoring', 'Rule-based detection', 'Operational dashboards'],
    stack: ['Java', 'Struts', 'jQuery', 'SQL'],
    caseStudy: {
      context:
        'CADENCE is an anti-money-laundering platform in the fraud and risk-management space, where credit risk scores drive detection of suspicious activity.',
      role: 'Systems Engineer / Senior Systems Engineer — architected the credit risk score calculation systems.',
      architecture: [
        'Credit risk score calculation built with Core Java and Spring MVC.',
        'REST and SOAP enterprise integrations with surrounding platforms.',
        'Detailed design specifications and junior-developer mentoring across the SDLC.',
      ],
      metrics: [{ value: '12', label: 'engineer team' }],
    },
  },
  {
    title: 'GenAI Mentorship Program',
    company: 'Internal',
    domain: 'Enablement · Leadership',
    description:
      'Hands-on upskilling program training 50+ engineers in Java, Python and applied Data Science / GenAI through workshops and project labs.',
    highlights: ['50+ engineers upskilled', 'Workshop curriculum', 'Real project mentoring'],
    stack: ['Java', 'Python', 'Pandas', 'Scikit-learn'],
    caseStudy: {
      context:
        'AI-assisted engineering only pays off when teams adopt it safely. This program upskills engineers and sets validation standards for AI-generated code.',
      role: 'Program lead — designed workshops and mentored engineers on real project work.',
      architecture: [
        'Internal workshops covering Java, Python, Data Science and AI-assisted engineering practices.',
        'AI4Tech adoption of Claude Code, GitHub Copilot and OpenAI Codex for refactoring, test generation and documentation.',
        'Responsible-AI validation gates: secure-coding checklist, mandatory peer review, automated test gating, and data-sensitivity handling for LLM inputs/outputs.',
      ],
      metrics: [{ value: '50+', label: 'engineers upskilled' }],
    },
  },
];
