export const experienceSubheadline =
  '13+ years architecting mission-critical enterprise systems and shipping production AI across FinTech and banking.';

export const experience = [
  {
    role: 'Software Engineering Lead (Director) / Manager',
    company: 'Morgan Stanley Advantage Services',
    location: 'Mumbai, India',
    period: 'Oct 2019 — Present',
    projects: [
      'Smart Platform — AI-driven Process Automation',
      'Inbox Manager — Intelligent Email Processing & Automation',
    ],
    bullets: [
      'Lead 4-5 engineers within a 12-15 engineer global team; architected Java/Spring Boot and Python (FastAPI) microservices that cut email processing time by 40% and save 44,000+ engineering hours annually.',
      'Built LLM-powered workflows combining agentic tool/function-calling with prompt-engineered entity & intent-recognition, using structured output schemas and similarity-search grounding to improve extraction accuracy and reduce hallucination.',
      'Designed and tuned Redis and Elasticsearch indices powering similarity search over historical case data for AI-assisted classification and grounding.',
      'Drove team-wide adoption of GitHub Copilot, Claude Code, and OpenAI Codex for refactoring, test generation and documentation — with a secure-coding checklist, mandatory peer review, and automated test gating.',
      'Set responsible-AI standards: data-sensitivity handling for LLM inputs/outputs and verification of AI-generated code, adopted across the global engineering group.',
      'Integrated NLP and GenAI for sentiment analysis, document summarization and anomaly detection across shared-operations workflows.',
      'Established CI/CD (Jenkins, GitHub Actions) and code-quality standards; integrated Microsoft D365 & Power Platform — recognized with the Center of Excellence Award for Innovation.',
    ],
    stack: ['Java', 'Spring Boot', 'Python', 'FastAPI', 'LangChain', 'OpenAI', 'Redis', 'Elasticsearch', 'Kafka', 'React', 'Jenkins'],
  },
  {
    role: 'Application Developer / Associate',
    company: 'JPMorgan Chase & Co.',
    location: 'Mumbai, India',
    period: 'Dec 2016 — Sep 2019',
    projects: ['DocXpress — Document Management, Automation & Digitization'],
    bullets: [
      'Owned end-to-end solution delivery for DocXpress across a 9-engineer global team, automating FX document processing with Java/J2EE OCR modules across digitization, fraud, and risk management workstreams.',
      'Built responsive ExtJS and Angular interfaces integrated with Spring Boot services and Elasticsearch retrieval to streamline global back-office operations.',
      'Led stakeholder impact analysis and Agile delivery across distributed engineering and operations teams to drive enterprise adoption.',
    ],
    stack: ['Java', 'J2EE', 'Spring Boot', 'Angular', 'ExtJS', 'Elasticsearch', 'OCR'],
  },
  {
    role: 'Systems Engineer / Senior Systems Engineer',
    company: 'Infosys Limited',
    location: 'Pune, India',
    period: 'Oct 2013 — Nov 2016',
    projects: [
      'SAFEKEY — Secure Authentication (Cards & Payments, Fraud Prevention)',
      'CADENCE — Anti-Money Laundering (Fraud & Risk Management)',
    ],
    bullets: [
      'Delivered client-facing authentication & risk modules for American Express (SAFEKEY Cards & Payments platform), supporting real-time transaction risk decisions.',
      'Architected credit risk score calculation systems for an anti-money-laundering platform (CADENCE) using Core Java, Spring MVC, and REST/SOAP enterprise integrations.',
      'Authored detailed design specifications and mentored junior developers across the full SDLC within a 12-member team.',
    ],
    stack: ['Java', 'J2EE', 'Spring MVC', 'SOAP', 'REST', 'jQuery'],
  },
];

/** Timeline bar above the roles, oldest first. Width follows `months`. */
export const careerSpans = [
  { company: 'Infosys', years: '2013 to 2016', months: 38 },
  { company: 'JPMorgan', years: '2016 to 2019', months: 34 },
  { company: 'Morgan Stanley', years: '2019 to now', months: 87 },
];
