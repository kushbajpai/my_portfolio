export const profile = {
  name: 'Kushagra Bajpai',
  firstName: 'Kushagra',
  lastName: 'Bajpai',
  role: 'Software Engineering Lead',
  greeting: "Hi, I'm Kushagra Bajpai.",
  headline: 'I take AI agents from prototype to production in banking.',
  heroSubheadline:
    'Software Engineering Lead in Mumbai, working in Python and Java/Spring Boot. Open to Forward Deployed Engineer and AI Architect roles.',
  /** Optional portrait for the About section, e.g. './kushagra.jpg' in public/. Shows the monogram when empty. */
  photoUrl: '',
  location: 'Mumbai, India',
  email: 'kushagrabajpai@outlook.in',
  phone: '+91-9545030082',
  // Raise ?v= whenever the PDF changes, so browsers don't open a saved copy of the old one.
  // Overridable at build time (the Claude-artifact build points this at the GitHub raw PDF).
  resumeUrl: (import.meta.env.VITE_RESUME_URL as string | undefined) || '/Kushagra_Bajpai_Resume.pdf?v=2',
  socials: {
    linkedin: 'https://www.linkedin.com/in/kushbajpai/',
    github: 'https://github.com/kushbajpai',
    kaggle: 'https://www.kaggle.com/kushagraai',
  },
  /** Shown in a row under the hero, newest first. */
  employers: ['Morgan Stanley', 'JPMorgan Chase', 'Infosys'],
  stats: [
    { value: '13+', label: 'years in banking and fintech systems' },
    { value: '44K+', label: 'estimated operations staff hours saved a year' },
    { value: '40%', label: 'less email processing time' },
    { value: '50+', label: 'engineers mentored' },
  ],
  aboutTitle: 'I build AI systems alongside the teams who use them',
  about: [
    'I work directly with operations teams across India, the US and Europe to turn ambiguous business problems into production systems. Today that means GenAI agents, search grounding and NLP pipelines at Morgan Stanley, after JPMorgan Chase and Infosys.',
    'I also help a global engineering group use Claude Code, GitHub Copilot and OpenAI Codex safely, with a secure-coding checklist, mandatory peer review and automated test gates.',
  ],
  contact: {
    subheadline:
      'Open to Forward Deployed Engineering, AI Solution Architecture, and 0-to-1 production GenAI engagements.',
    currently:
      'Software Engineering Lead shipping production GenAI automation at Morgan Stanley. Open to conversations on Forward Deployed Engineering, AI Solution Architecture, Agentic AI/RAG in regulated environments, and enterprise Java + Python integrations.',
  },
  footerRoleLine: 'Software Engineering Lead · Mumbai, India',
};
