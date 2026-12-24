import type { ShowcaseProject } from './projects';

export type { ShowcaseProject };

export interface PersonalProject extends ShowcaseProject {
  category: 'ai' | 'backend' | 'app';
}

export const projectFilters: { id: PersonalProject['category'] | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'ai', label: 'Agents and RAG' },
  { id: 'backend', label: 'Backend' },
  { id: 'app', label: 'Apps' },
];

/**
 * Personal, public projects. Facts and figures are taken from each repository's own README.
 * Not included on purpose: forks, course assignments, empty/undocumented repos.
 */
export const personalProjects: PersonalProject[] = [
  {
    title: 'TalentLens — RAG Resume Screener',
    category: 'ai',
    company: 'Personal project',
    domain: 'RAG · Retrieval Engineering',
    description:
      'Evidence-first resume screening built stage by stage to demonstrate applied-AI architecture: hybrid retrieval, reranking, grounded generation with guardrails, evaluation and responsible AI. Runs fully offline.',
    highlights: ['Hybrid BM25 + dense retrieval with RRF', 'Cross-encoder rerank, measured by ablation', 'Citation guardrails and PII/bias checks'],
    stack: ['Python', 'FastAPI', 'ChromaDB', 'MiniLM', 'BM25', 'Docker'],
    repoUrl: 'https://github.com/kushbajpai/rag-resume-screener',
    caseStudy: {
      context:
        'Resume screening is a retrieval problem with real fairness risk. TalentLens shows how each architectural choice (chunking, hybrid search, reranking, guardrails) earns its place by being measured on a labelled set rather than assumed.',
      role: 'Sole author — designed the pipeline, evaluation harness, guardrails and docs; tagged each stage (v0.1 → v1.0) with a learning note.',
      architecture: [
        'Parse PDF/DOCX/TXT, redact PII before indexing, and chunk by resume section.',
        'BM25 and dense (MiniLM + Chroma) retrieval fused with Reciprocal Rank Fusion, then reranked by a cross-encoder.',
        'Scoring combines must-have skills, nice-to-have skills and semantic match, with gating.',
        'Grounded explainer cites resume snippets; a guardrail rejects uncited or unsupported claims and falls back to a template.',
        'Swappable Retriever and LLMClient protocols; optional OpenAI/Anthropic explanations. Responsible-AI notes: name-swap bias test, blind mode, decision-support framing.',
        'Dockerfile, CI, ADRs and per-stage learning notes.',
      ],
      metrics: [
        { value: '0.60 → 0.80', label: 'precision@5, keyword baseline → hybrid + rerank' },
        { value: '0.82 → 0.91', label: 'nDCG@10 on the same set' },
        { value: '5 × 30', label: 'job descriptions × synthetic resumes in the eval' },
      ],
      limitations:
        'Synthetic data only; skill taxonomy is lexical; in-memory store; the small eval set is not a fairness audit. Latency figures include per-request re-indexing at demo scale.',
      links: [{ label: 'GitHub repository', href: 'https://github.com/kushbajpai/rag-resume-screener' }],
    },
  },
  {
    title: 'GenAI Everyday Apps',
    category: 'ai',
    company: 'Personal project',
    domain: 'GenAI · Production Patterns',
    description:
      'Production-minded Claude apps for everyday problems in India: LetterSense (Python/FastAPI) and SpendWise (Java/Spring Boot) as servers, plus four apps that run directly inside Claude.',
    highlights: ['Typed, schema-constrained LLM output', 'LLM behind a port — tests run offline', 'LLM + deterministic rules ensemble'],
    stack: ['Python', 'FastAPI', 'Java 21', 'Spring Boot', 'Pydantic', 'Claude API'],
    repoUrl: 'https://github.com/kushbajpai/genai-everyday-apps',
    caseStudy: {
      context:
        'Everyday paperwork and money questions ("what does this notice mean, and is it a scam?", "which subscriptions am I still paying for?") are a good testbed for production GenAI: messy multimodal input, structured extraction and privacy constraints.',
      role: 'Sole author — built both server apps and the in-Claude apps, with CI for lint, type-check and tests.',
      architecture: [
        'LetterSense: PDF/photo/text input, structured outputs, multi-turn Q&A with prompt caching, and an LLM + rule-engine ensemble for scam checks (Python 3.11+, FastAPI, Pydantic, strict mypy).',
        'SpendWise: extracts typed records from messy SMS, e-mail and receipts, with deterministic subscription detection and analytics beside the LLM (Java 21, Spring Boot 3.5, JPA).',
        'LLM sits behind an interface so every test suite runs offline with fakes; model output is treated as untrusted and validated and bounded.',
        'Privacy by design: LetterSense never writes documents to disk; SpendWise sends only aggregates to the AI coach.',
        'Graceful failure handling for refusals, max-token stops and rate limits; Dockerfiles, health checks and env-based config.',
      ],
      metrics: [
        { value: '6', label: 'apps: 2 servers, 4 inside Claude' },
        { value: '2', label: 'stacks: Python/FastAPI and Java/Spring Boot' },
      ],
      links: [{ label: 'GitHub repository', href: 'https://github.com/kushbajpai/genai-everyday-apps' }],
    },
  },
  {
    title: 'Agents From Scratch',
    category: 'ai',
    company: 'Personal project',
    domain: 'Agentic AI · Evals',
    description:
      'A from-scratch to advanced agents curriculum where every abstraction is hand-built — the agent harness, tools, memory, RAG and evals — then rebuilt on LangGraph and smolagents.',
    highlights: ['6-job agent harness, bounded loop', 'Outcome + trajectory + LLM-as-judge evals', 'Runs with no API key'],
    stack: ['Python', 'LangGraph', 'smolagents', 'RAG', 'Evals'],
    repoUrl: 'https://github.com/kushbajpai/ai_agents',
    caseStudy: {
      context:
        'Frameworks hide what an agent actually does. This repo rebuilds the pieces by hand so the behaviour — and the failure modes — are understood before reaching for a framework.',
      role: 'Sole author — designed the lessons, harness, tools, evals and tests.',
      architecture: [
        'Harness covering six jobs: prompt construction, the loop, parsing, tool execution, context management and stop conditions.',
        'A scripted fake LLM makes agents and tests deterministic with no API key; the model is injected, and the loop is always bounded by max_steps.',
        'Tools are function + schema, including a safe calculator (no eval); tool errors are fed back so the model can recover.',
        'The same agent rebuilt on LangGraph and smolagents and mapped back to the harness; behavioural tests run against both.',
        'Memory (note store and context summarization), naive/advanced/modular RAG with a faithfulness check, and evals scoring outcome, trajectory and LLM-as-judge.',
      ],
      metrics: [
        { value: '7', label: 'lessons completed (multi-agent next)' },
        { value: '2', label: 'frameworks rebuilt: LangGraph, smolagents' },
        { value: '6', label: 'harness jobs, each mapped to code' },
      ],
      limitations: 'A learning repository: it favours clarity over scale and uses a scripted model by default.',
      links: [{ label: 'GitHub repository', href: 'https://github.com/kushbajpai/ai_agents' }],
    },
  },
  {
    title: 'Portfolio MCP Server',
    category: 'ai',
    company: 'Personal project',
    domain: 'MCP · AI Integration',
    description:
      'Added a public MCP server to my portfolio using Lovable, with five read-only tools that let AI assistants query my profile and work.',
    highlights: ['Five read-only tools', 'Structured tool results', 'Shares one data source with the site'],
    stack: ['TypeScript', 'MCP', 'Lovable', 'Supabase Edge Functions'],
    caseStudy: {
      context:
        'AI assistants usually have to scrape a portfolio page and guess its structure. This server gives them the same public content as data they can ask for directly.',
      role: 'Owner — added the MCP server to my own portfolio by directing Lovable, which generated the code.',
      architecture: [
        'Five tools: get_profile, list_experience, list_projects, list_skills and list_education.',
        'Every tool is annotated as read-only and idempotent, so an assistant can call it safely.',
        'Tools return structured content as well as text, and read the same data files that render the site.',
        'Runs as a Supabase Edge Function beside the React site.',
      ],
      metrics: [{ value: '5', label: 'read-only MCP tools' }],
      limitations: 'The tools take no inputs yet, so an assistant receives a full list and filters it itself.',
      links: [{ label: 'Live site', href: 'https://kushagrabajpai.lovable.app' }],
    },
  },
  {
    title: 'LittleSteps — Parenting Mentor',
    category: 'app',
    company: 'Personal project',
    domain: 'Consumer AI · Product',
    description:
      'Mobile-first parenting mentor for families with children aged 2–8, tuned for India: one small play-based activity a day, a calm AI coach for tricky moments, school-work help, habits, learning plans and a private growth journal.',
    highlights: ['Safety triage before any AI call', 'Replies in 11 languages', 'Row-level security on every table'],
    stack: ['React', 'TypeScript', 'TanStack Start', 'Supabase', 'Gemini', 'Lovable'],
    repoUrl: 'https://github.com/kushbajpai/littlesteps-mentor',
    caseStudy: {
      context:
        'Parents of young children want quick, practical ideas and reassurance, not another app that nags. The challenge was adding an AI coach that is genuinely useful while never putting a child at risk or exposing a family\'s data.',
      role: 'Sole author — product, content model, safety design, data model and the AI integration.',
      architecture: [
        'A recommendation engine picks the day\'s activity from 72 guided activities across 9 developmental areas, using age, interests, goals, available minutes and the parent\'s feedback.',
        'Every coach message first goes through a local triage for emergencies and safeguarding. A match shows India\'s 112 and CHILDLINE 1098 numbers right away, without waiting for a model.',
        'The coach never diagnoses, treats what the parent shares as context rather than instructions, and falls back to curated answers when the AI is unavailable.',
        'School notes are wrapped as untrusted documents so text inside them can\'t redirect the model, and the reply must be a JSON object with fixed keys.',
        'Supabase Auth (email and Google) with Row Level Security on every table. No photos, recordings or school names are stored. AI calls run only in server functions.',
      ],
      metrics: [
        { value: '72', label: 'guided activities across 9 areas' },
        { value: '36', label: 'unit tests on the engine and safety triage' },
      ],
      links: [
        { label: 'Live app', href: 'https://littlesteps-mentor.lovable.app' },
        { label: 'GitHub repository', href: 'https://github.com/kushbajpai/littlesteps-mentor' },
      ],
    },
  },
  {
    title: 'Trade Position Service',
    category: 'backend',
    company: 'Personal project',
    domain: 'Trading · Java Backend',
    description:
      'Spring Boot service that turns a stream of trade inserts, amendments and cancels into net positions per security, staying correct when messages arrive out of order, twice, or concurrently.',
    highlights: ['Highest version wins, order-independent', 'Idempotent by trade ID and version', 'Ordered row locks, retried races'],
    stack: ['Java 21', 'Spring Boot 3.5', 'PostgreSQL', 'Flyway', 'Angular', 'Docker'],
    repoUrl: 'https://github.com/kushbajpai/trade-position-service',
    caseStudy: {
      context:
        'Position keeping is a core trading-desk problem: trades are booked, corrected and cancelled as new versions, and upstream systems deliver those messages late, twice or in parallel. The position must be right regardless.',
      role: 'Sole author — domain rules, persistence design, concurrency model, API, UI and tests.',
      architecture: [
        'Append-only transaction log, unique on (trade_id, version), so resubmissions are idempotent and every message has an audited outcome: APPLIED, STALE or DUPLICATE.',
        'A trades table holds each trade\'s latest version and signed contribution; applying a newer version reverses the old contribution (even on a different security) and adds the new one.',
        'Trade and position rows are locked with SELECT … FOR UPDATE, positions in security-code order to rule out deadlocks; races on brand-new keys are retried with jittered back-off.',
        'Flyway-managed schema on PostgreSQL (H2 locally), Bean Validation with RFC 7807 problem details, OpenAPI docs, Actuator and Prometheus metrics, structured JSON logs.',
        'Docker Compose stack (Postgres, API, Angular UI) and CI with a JaCoCo coverage gate.',
      ],
      metrics: [
        { value: '42', label: 'tests, incl. 12 shuffled arrival orders and a 16-thread race' },
        { value: '96%', label: 'line coverage' },
        { value: '3', label: 'outcomes every message is audited with' },
      ],
      links: [{ label: 'GitHub repository', href: 'https://github.com/kushbajpai/trade-position-service' }],
    },
  },
  {
    title: 'Deal Pipeline',
    category: 'backend',
    company: 'Personal project',
    domain: 'FinTech · Full Stack',
    description:
      'Deal-flow tool for a venture or private-equity team: a Kanban pipeline from Sourced to Invested, Investment Committee memos with full version history, an audit log of stage moves, and role-based access.',
    highlights: ['Versioned IC memos', 'Audit log with user role', 'JWT auth, admin-only user management'],
    stack: ['Python', 'FastAPI', 'SQLAlchemy 2', 'React 19', 'TypeScript', 'Docker'],
    repoUrl: 'https://github.com/kushbajpai/deal-pipeline',
    caseStudy: {
      context:
        'Investment teams track deals across stages and debate them in IC memos that change between drafts. The tool keeps every memo version and every stage move, so the committee can see what changed and who moved what.',
      role: 'Sole author — API design, data model, auth and the React front end.',
      architecture: [
        'FastAPI routers over services and repositories on SQLAlchemy 2, wired through a small DI container, with Pydantic v2 validating every request.',
        'Each IC memo save creates a new immutable version; stage moves are logged as activities with old value, new value, user and role.',
        'bcrypt password hashing, short-lived JWT access tokens with refresh tokens, and role checks enforced on the server.',
        'React 19 + Vite front end with React Query and drag-and-drop Kanban (dnd-kit).',
        'Docker Compose for API and UI; CI runs pytest, ESLint, a type-checked build and the Docker build.',
      ],
      metrics: [
        { value: '6', label: 'pipeline stages, Sourced → Invested / Passed' },
        { value: '34', label: 'API tests against a throwaway database' },
      ],
      links: [{ label: 'GitHub repository', href: 'https://github.com/kushbajpai/deal-pipeline' }],
    },
  },
  {
    title: 'ShopAssist AI 2.0',
    category: 'ai',
    company: 'Personal project',
    domain: 'Function Calling · Chatbot',
    description:
      "A laptop recommendation chatbot that uses OpenAI's Function Calling API to turn a natural conversation into structured requirements and matched products.",
    highlights: ['Function-calling recommendation flow', 'Pydantic-validated models', 'Modular core / services / utils'],
    stack: ['Python', 'OpenAI', 'Function Calling', 'Pydantic', 'pytest'],
    repoUrl: 'https://github.com/kushbajpai/ShopAssist-AI-2.0',
    caseStudy: {
      context:
        'Product advice needs the model to extract what the user actually wants (budget, portability, GPU needs) and match it against a catalogue — a classic tool-calling use case.',
      role: 'Author — built the Function Calling version of the chatbot with a modular Python package.',
      architecture: [
        'Function-calling layer integrates directly with the OpenAI API for streamlined requirement extraction.',
        'Recommendation engine scores laptops across GPU intensity, display quality, portability, multitasking, processing speed and budget.',
        'Conversation manager handles dialogue flow; a data processor filters the laptop catalogue.',
        'Pydantic models validate inputs; clean package layout (core, models, services, utils) with a CLI and tests.',
      ],
      metrics: [{ value: '6', label: 'requirement dimensions scored per recommendation' }],
      links: [{ label: 'GitHub repository', href: 'https://github.com/kushbajpai/ShopAssist-AI-2.0' }],
    },
  },
  {
    title: 'Plate & Pace',
    category: 'app',
    company: 'Personal project',
    domain: 'AI-assisted Logging · Product',
    description:
      'Mobile-first health tracker for calories, macros, exercise, strength, steps, water and weight, with AI-assisted logging from text, voice or photos. One codebase runs in four places.',
    highlights: ['Editable AI drafts before saving', 'Auto targets from Mifflin-St Jeor BMR', 'Private per-member data'],
    stack: ['HTML', 'Claude', 'Claude Artifacts', 'Lovable'],
    repoUrl: 'https://github.com/kushbajpai/plate-and-pace',
    caseStudy: {
      context:
        'Started as a private two-person household log and grew into a version for a group of friends. The challenge was making logging effortless ("2 parathas with curd and chai, 45 min squats") without trusting the model blindly.',
      role: 'Sole author — product, data model, AI logging flow and deployments.',
      architecture: [
        'AI logging turns free text, dictation or a photo of a plate, label or tracker screen into an editable draft; nothing is saved until the user confirms.',
        'Targets are computed from Mifflin-St Jeor BMR × activity level and weight-loss pace; protein, fat, fibre, water and steps follow, and every target can be overridden.',
        'Calorie maths uses MET values for cardio, sets and minutes for strength, and counts steps only above an activity-level baseline.',
        'The same app code runs as a personal artifact, a friends edition with private per-member data, a standalone web app and a Lovable mount.',
      ],
      metrics: [{ value: '4', label: 'deployments from one codebase' }],
      links: [{ label: 'GitHub repository', href: 'https://github.com/kushbajpai/plate-and-pace' }],
    },
  },
];
