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
    usedIn: ['Smart Platform', 'Inbox Manager', 'Trade Position Service'],
    items: ['Elasticsearch', 'Redis', 'PostgreSQL'],
  },
  {
    title: 'Delivery & Enterprise Integration',
    usedIn: ['Smart Platform', 'Trade Position Service', 'Deal Pipeline'],
    items: ['Docker', 'Microsoft D365', 'Power Platform', 'GitHub Actions', 'Jenkins'],
  },
  {
    title: 'Messaging & Monitoring',
    usedIn: ['Inbox Manager', 'Trade Position Service'],
    items: ['Kafka', 'Prometheus', 'Structured Logging'],
  },
  {
    title: 'Frontend',
    usedIn: ['DocXpress', 'Deal Pipeline', 'LittleSteps — Parenting Mentor'],
    items: ['React', 'React Query', 'Angular'],
  },
];
