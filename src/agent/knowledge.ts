import type { KbDoc } from './retrieval';
import { profile } from '../data/profile';

export const knowledge: KbDoc[] = [
  {
    id: 'genai-chat',
    title: 'Generative AI chat at Mercedes-Benz.io',
    text: 'ai chat shipped production generative llm agent agentic built designed led mercedes website customers conversational assistant',
    answer:
      'At Mercedes-Benz.io, Raphael designed and led the development of the new Generative AI Chat, which is used across the entire Mercedes-Benz website. He owned it end to end: the conversational experience, the frontend architecture, and aligning product, business and engineering to ship it to markets across 30+ countries.',
  },
  {
    id: 'why-ai',
    title: 'Why AI engineering and forward-deployed roles',
    text: 'why ai engineer forward deployed next move pivot change direction future looking goal motivation',
    answer:
      'Raphael’s career has always sat where business problems meet code. Shipping a GenAI chat to millions of potential customers showed him that the hard part of AI isn’t the model. It’s fitting it into a real product, with real users and real constraints. That’s exactly the AI Engineer / Forward Deployed Engineer job, so that’s where he’s heading.',
  },
  {
    id: 'forward',
    title: 'Forward-deployed and client-facing work at Halliburton',
    text: 'forward deployed client customer meetings requirements discovery stakeholder business translate halliburton oil gas bridge',
    answer:
      'He has done forward-deployed work for years without the title. At Halliburton he was the frontend focal point on a $1M+ Oil & Gas product and led client meetings to translate domain needs into software. At Mercedes-Benz.io he acts as the bridge between business and technical teams.',
  },
  {
    id: 'current',
    title: 'Current role: Application Architect',
    text: 'current role now job position title architect search result page specs specifications mercedes',
    answer:
      'He is currently the Application Architect for the Search Result Page at Mercedes-Benz.io in Lisbon (since Jul 2025). The product serves 500k+ monthly users across 30+ countries. He writes the technical specifications that turn business goals into buildable systems.',
  },
  {
    id: 'stack',
    title: 'Tech stack and skills',
    text: 'tech stack skills typescript javascript vue react angular vite pinia vitest testing aws rxjs frontend tools languages programming',
    answer:
      'Day to day: TypeScript, Vue 3, React and Angular, with Vite, Pinia and Vitest. Plus RxJS, AWS and a strong testing habit (80%+ coverage). On the AI side: LLM-powered product features, conversational and agentic UX, and retrieval/grounding. This agent is a small example.',
  },
  {
    id: 'migration',
    title: 'AngularJS to Vue 3 migration',
    text: 'migration angularjs vue legacy modernize golive release vite pinia vitest',
    answer:
      'In 2024 he led the migration of a legacy AngularJS app to Vue 3, Vite, Pinia and Vitest at Mercedes-Benz.io, during a critical go-live, while mentoring peers on the new stack.',
  },
  {
    id: 'first-ai',
    title: 'First AI project: computer vision research',
    text: 'first ai project cv computer vision image recognition drowsiness fatigue driver vehicle safety paper research 2017 prototype',
    answer:
      'His first AI project dates back to 2017: a co-authored paper and prototype of a vehicle safety system that detects driver drowsiness and fatigue using image recognition. AI isn’t a new interest. He’s coming back to it with seven years of production experience.',
  },
  {
    id: 'experience',
    title: 'Career overview and years of experience',
    text: 'experience career years history companies background timeline halliburton crowdform vortal multivision mercedes',
    answer:
      'He has 7+ years of shipping production software: Halliburton (2019–21), Crowdform (2021), Multivision @ Vortal (2021–22), and Mercedes-Benz.io since 2022. At Mercedes-Benz.io he went from Frontend Engineer to Senior Engineer to Application Architect.',
  },
  {
    id: 'leadership',
    title: 'Leadership and mentoring',
    text: 'leadership lead mentor mentoring team interviews hiring workshops coaching',
    answer:
      'He has led feature teams, mentored peers through migrations, run workshops with his team, and supported hiring through code evaluations and technical interviews. He also writes about career growth on Medium.',
  },
  {
    id: 'education',
    title: 'Education',
    text: 'education degree university mba software engineering ufrj study school',
    answer:
      'He holds an MBA in Software Engineering from UFRJ (Universidade Federal do Rio de Janeiro, 2020–21), after his undergraduate studies at Faculdade Católica Salesiana (2013–18).',
  },
  {
    id: 'awards',
    title: 'Awards and recognition',
    text: 'awards recognition prize rising star halliburton olympiad math mathematics',
    answer:
      'He received Halliburton’s “Landmark Developer Team Rising Star” award (2020) and an honorable mention at the Brazilian Mathematics Olympiad (2006).',
  },
  {
    id: 'location',
    title: 'Location and languages',
    text: 'location live based where lisbon portugal brazil language portuguese english spanish relocate remote',
    answer:
      'He is based in Lisbon, Portugal, and originally from Brazil. He speaks Portuguese and English at native/bilingual level, plus some Spanish.',
  },
  {
    id: 'contact',
    title: 'How to contact Raphael',
    text: 'contact hire email reach talk available opportunity role job interview linkedin',
    answer: `The fastest way is email (${profile.email}) or LinkedIn. He’s especially interested in conversations about AI Engineering and Forward Deployed Engineering roles.`,
  },
  {
    id: 'writing',
    title: 'Writing',
    text: 'writing blog article medium posts career skills attitudes next step',
    answer:
      'He writes on Medium, mostly about engineering and career growth. One recent piece covers the skills and attitudes that help you take the next step in your career (in Portuguese).',
  },
  {
    id: 'meta',
    title: 'How this agent works',
    text: 'how agent work website built this demo retrieval bm25 rag llm trace browser search index',
    answer:
      'I’m a small retrieval agent running entirely in your browser. Your question is tokenized (with stemming and synonyms), scored against a hand-written knowledge base with BM25, and the best-grounded passage is streamed back with its sources. If nothing scores high enough, I say I don’t know instead of making something up. Plug an LLM in after the retrieval step and this becomes a RAG pipeline.',
  },
];

export const suggestions = [
  'What AI has he shipped?',
  'Why AI engineering / FDE?',
  'Has he worked directly with clients?',
  'What’s his stack?',
  'How does this agent work?',
];
