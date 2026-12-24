interface SkillGroup {
  title: string;
  /** Titles from projects.ts / personalProjects.ts whose stack or case study uses skills in this group. */
  usedIn?: string[];
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'AI / ML & Agentic Architecture',
    usedIn: ['Smart Platform', 'TalentLens — RAG Resume Screener', 'Agents From Scratch', 'Portfolio MCP Server'],
    items: [
      'Agentic AI',
      'Tool/Function Calling',
      'Structured Outputs',
      'RAG',
      'Similarity Search Grounding',
      'Model Context Protocol (MCP)',
      'LLM Evaluation',
      'Prompt Engineering',
      'LangChain',
      'LangGraph',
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
    items: ['Python', 'Java 11+', 'JavaScript', 'TypeScript', 'SQL'],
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
    usedIn: ['Smart Platform', 'Inbox Manager', 'TalentLens — RAG Resume Screener', 'Trade Position Service'],
    items: ['Elasticsearch', 'Redis', 'PostgreSQL', 'ChromaDB'],
  },
  {
    title: 'Delivery & Enterprise Integration',
    usedIn: ['Smart Platform', 'Trade Position Service', 'Deal Pipeline'],
    items: ['Docker', 'Microsoft D365', 'Power Platform', 'GitHub Actions', 'Jenkins'],
  },
  {
    title: 'Monitoring',
    usedIn: ['Trade Position Service'],
    items: ['Prometheus', 'Structured Logging'],
  },
  {
    title: 'Frontend',
    usedIn: ['DocXpress', 'Deal Pipeline', 'LittleSteps — Parenting Mentor'],
    items: ['React', 'React Query', 'Angular'],
  },
];
