import type { ShowcaseProject } from './projects';

export type { ShowcaseProject };

/**
 * Personal, public projects. Facts and figures are taken from each repository's own README.
 * Not included on purpose: forks, course assignments, empty/undocumented repos.
 */
export const personalProjects: ShowcaseProject[] = [
  {
    title: 'TalentLens — RAG Resume Screener',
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
    title: 'ShopAssist AI 2.0',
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
