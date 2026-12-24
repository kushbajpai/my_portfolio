const agentsRepo = 'https://github.com/kushbajpai/ai_agents';
const mlRepo = 'https://github.com/kushbajpai/iiitb-ml-ai-portfolio';

/** The finished lessons in the ai_agents README, in order. */
export const agentCourse = {
  title: 'Build an AI agent from scratch',
  description:
    'Runnable Python lessons that hand-build what agent frameworks do for you, then rebuild the same agent on LangGraph and smolagents. The core lessons run without an API key.',
  href: agentsRepo,
  lessons: [
    'What an agent is',
    'The harness',
    'Agent evals',
    'LangGraph and smolagents',
    'Memory and context',
    'RAG agents and how they fail',
    'Interview drills',
  ],
};

const learn = (folder: string) => `${mlRepo}/blob/main/${folder}/learn/1-concepts.md`;

/** Each guide has concepts, a project walkthrough and a cheat sheet. */
export const mlGuides = [
  { title: 'Linear regression', project: 'Bike-sharing demand', href: learn('01-linear-regression-bike-sharing') },
  { title: 'Neural networks and CNNs', project: 'Waste segregation', href: learn('02-cnn-waste-segregation') },
  { title: 'RNNs, LSTMs and GRUs', project: 'Stock prices', href: learn('03-rnn-stock-prices') },
  { title: 'Text representation', project: 'Fake news detection', href: learn('04-nlp-fake-news-detection') },
  { title: 'VAEs, GANs and diffusion', project: 'Image generation', href: learn('05-image-generation-gan-vae') },
  { title: 'POS tagging, parsing and NER', project: 'Syntactic processing', href: learn('06-syntactic-processing') },
];
