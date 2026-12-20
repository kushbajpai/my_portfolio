export const profile = {
  name: 'Kushagra Bajpai',
  firstName: 'Kushagra',
  lastName: 'Bajpai',
  role: 'Forward Deployed Engineer & AI Solution Architect',
  statusPill: 'Forward Deployed Engineer · AI Solution Architect',
  heroSubheadline:
    'Forward Deployed Engineer & AI Solution Architect — Shipping Production AI Agents, LLM Grounding (Redis/Elasticsearch) & Enterprise Integrations | Python, Java/Spring Boot.',
  location: 'Mumbai, India',
  email: 'kushagrabajpai@outlook.in',
  phone: '+91-9545030082',
  // Overridable at build time (the Claude-artifact build points this at the GitHub raw PDF).
  resumeUrl: (import.meta.env.VITE_RESUME_URL as string | undefined) || '/Kushagra_Bajpai_Resume.pdf',
  socials: {
    linkedin: 'https://www.linkedin.com/in/kushbajpai/',
    github: 'https://github.com/kushbajpai',
    kaggle: 'https://www.kaggle.com/kushagraai',
  },
  stats: [
    { label: 'Years of experience', value: '13+' },
    { label: 'Hours saved annually', value: '44K+' },
    { label: 'Engineers mentored', value: '50+' },
    { label: 'Efficiency gain', value: '40–50%' },
  ],
  aboutTitle: 'AI Architect. Forward-Deployed Builder. Mentor.',
  about: [
    "I'm a Forward Deployed Engineer and AI Solution Architect with 13+ years across Infosys (AmEx SAFEKEY & AML CADENCE), JPMorgan Chase (DocXpress), and Morgan Stanley (Smart Platform & Inbox Manager). I work directly with operations stakeholders across India, the US, and Europe to turn ambiguous business problems into production systems.",
    "At Morgan Stanley I take GenAI agents (tool/function calling, structured outputs), Redis/Elasticsearch similarity grounding, and NLP pipelines from prototype to production — cutting email processing time by 40% and saving an estimated 44,000+ engineering hours annually.",
    "I also scale AI-assisted engineering across a global group with Claude Code, GitHub Copilot, and OpenAI Codex, backed by responsible-AI validation gates: a secure-coding checklist, mandatory peer review, and automated test gating. Executive PGP in Machine Learning & AI (GenAI), IIIT Bangalore.",
  ],
  contact: {
    subheadline:
      'Open to Forward Deployed Engineering, AI Solution Architecture, and 0-to-1 production GenAI engagements.',
    currently:
      'Software Engineering Lead shipping production GenAI automation at Morgan Stanley. Open to conversations on Forward Deployed Engineering, AI Solution Architecture, Agentic AI/RAG in regulated environments, and enterprise Java + Python integrations.',
  },
  footerRoleLine: 'Forward Deployed Engineer & AI Solution Architect · Mumbai, India',
};
