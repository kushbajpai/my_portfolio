export interface FocusArea {
  title: string;
  description: string;
  /** Titles from projects.ts / personalProjects.ts. Each opens that project's case study. */
  projects: string[];
}

export const focusAreas: FocusArea[] = [
  {
    title: 'AI agents',
    description: 'Agents that call tools, return structured output and hand work to downstream systems.',
    projects: ['Smart Platform', 'Agents From Scratch', 'Portfolio MCP Server'],
  },
  {
    title: 'Search and RAG',
    description: 'Answers grounded in past cases and cited sources, with evals to check them.',
    projects: ['Inbox Manager', 'TalentLens — RAG Resume Screener'],
  },
  {
    title: 'Banking systems',
    description: 'Java and Python services for operations, payments, fraud and trade data.',
    projects: ['DocXpress', 'SAFEKEY', 'Trade Position Service'],
  },
  {
    title: 'Helping teams adopt AI',
    description: 'Workshops and working rules for coding assistants: a secure-coding checklist, peer review and test gates.',
    projects: ['GenAI Mentorship Program'],
  },
];
