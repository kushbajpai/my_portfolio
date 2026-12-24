interface SkillGroup {
  title: string;
  /** Titles from projects.ts / personalProjects.ts whose stack or case study uses skills in this group. */
  usedIn?: string[];
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'AI / ML & Agentic Architecture',
    usedIn: ['Smart Platform', 'TalentLens — RAG Resume Screener', 'Agents From Scratch'],
    items: [
      'Agentic AI',
      'Tool/Function Calling',
      'Structured Outputs',
      'RAG',
      'Similarity Search Grounding',
      'Model Context Protocol (MCP)',
      'Prompt Engineering',
      'LangChain',
      'OpenAI',
      'NLP',
      'Scikit-learn',
      'NumPy',
      'Pandas',
    ],
  },
  {
    title: 'AI-Assisted Engineering (AI4Tech)',
    items: ['Claude Code', 'GitHub Copilot', 'OpenAI Codex', 'Refactoring', 'Test Generation', 'Responsible AI Validation'],
  },
  {
    title: 'Languages',
    usedIn: ['Inbox Manager', 'GenAI Everyday Apps'],
    items: ['Python', 'Java 11+', 'JavaScript', 'SQL'],
  },
  {
    title: 'Java & Enterprise Backend',
    usedIn: ['Inbox Manager', 'Trade Position Service'],
    items: [
      'Spring Boot',
      'Spring MVC',
      'FastAPI',
      'REST APIs',
      'Microservices',
      'Event-Driven Architecture',
      'Multithreading',
      'Systems Design',
      'Design Patterns',
      'SOLID & Clean Code',
    ],
  },
  {
    title: 'Databases & Search Grounding',
    usedIn: ['Smart Platform', 'Inbox Manager'],
    items: ['Elasticsearch', 'Redis', 'MongoDB', 'DB2', 'Greenplum'],
  },
  {
    title: 'Cloud & Enterprise Integration',
    items: ['AWS', 'Azure', 'Kubernetes', 'Docker', 'Microsoft D365', 'Power Platform', 'GitHub Actions', 'Jenkins'],
  },
  {
    title: 'Messaging & Observability',
    usedIn: ['Inbox Manager'],
    items: ['Kafka', 'MQ', 'Splunk', 'OpenTelemetry', 'Distributed Tracing', 'Logging & Metrics'],
  },
  {
    title: 'Frontend',
    usedIn: ['DocXpress', 'Deal Pipeline', 'LittleSteps — Parenting Mentor'],
    items: ['React.js', 'Context', 'Redux', 'React Query', 'Hooks', 'Angular 12+'],
  },
];
