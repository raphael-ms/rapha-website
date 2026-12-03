// Single source of truth for site content.
// Both the page sections and the in-browser agent's knowledge base read from here.

export const profile = {
  name: 'Raphael Marques',
  location: 'Lisbon, Portugal',
  email: 'raphaelmarques77@gmail.com',
  linkedin: 'https://www.linkedin.com/in/raphaelmarques77/',
  medium: 'https://medium.com/@raphaelmarques77',
  role: 'AI Engineer · Application Architect',
  yearsShipping: '7+',
};

export const metrics = [
  { value: '500k+', label: 'monthly users on products I architect' },
  { value: '30+', label: 'countries reached at Mercedes-Benz' },
  { value: '7+', label: 'years shipping production software' },
  { value: '1', label: 'GenAI chat shipped site-wide' },
];

export interface CaseStudy {
  id: string;
  kicker: string;
  title: string;
  org: string;
  year: string;
  summary: string;
  points: string[];
  stack: string[];
  featured?: boolean;
}

export const caseStudies: CaseStudy[] = [
  {
    id: 'genai-chat',
    kicker: 'Generative AI',
    title: 'A generative AI chat across a global car website',
    org: 'Mercedes-Benz',
    year: '2024–25',
    summary:
      'I designed and led the development of the new Generative AI Chat, now used across the whole Mercedes-Benz website. I owned the work end to end, from turning business goals into a conversational experience to shipping it in front of real customers.',
    points: [
      'Designed the conversational experience and the frontend architecture behind it',
      'Led delivery across product, business and engineering stakeholders',
      'Rolled out site-wide to markets across 30+ countries',
    ],
    stack: ['LLM UX', 'Agentic flows', 'Vue 3', 'TypeScript', 'Streaming UI'],
    featured: true,
  },
  {
    id: 'srp',
    kicker: 'Architecture',
    title: 'Search Result Page for 500k+ monthly users',
    org: 'Mercedes-Benz.io',
    year: '2024–now',
    summary:
      'I’m the Application Architect for the Search Result Page. I write the technical specifications that align engineering with business goals and act as the bridge between teams.',
    points: [
      'Detailed software specifications, from business need to implementation',
      'Cross-functional alignment between product, design and engineering',
    ],
    stack: ['System design', 'Vue.js', 'TypeScript'],
  },
  {
    id: 'migration',
    kicker: 'Modernisation',
    title: 'AngularJS → Vue 3, during a critical go-live',
    org: 'Mercedes-Benz.io · GPME & Seller.Center',
    year: '2024',
    summary:
      'I led the migration of a legacy AngularJS app to Vue 3, Vite, Pinia and Vitest without stopping delivery during a critical go-live.',
    points: ['Incremental migration strategy', 'Mentored peers through the new stack', '80%+ test coverage culture'],
    stack: ['Vue 3', 'Vite', 'Pinia', 'Vitest'],
  },
  {
    id: 'halliburton',
    kicker: 'Forward-deployed',
    title: 'Frontend lead in the room with clients',
    org: 'Halliburton',
    year: '2019–21',
    summary:
      'I was the frontend focal point on a $1M+ Oil & Gas product. I led client meetings to turn domain needs into software, which was forward-deployed work before it had a name.',
    points: ['Client-facing requirement discovery', 'Reactive architecture on AWS', '"Landmark Developer Team Rising Star" award, 2020'],
    stack: ['Angular', 'RxJS', 'AWS'],
  },
  {
    id: 'cv-research',
    kicker: 'Where it started',
    title: 'Computer vision to keep drivers awake',
    org: 'Research paper',
    year: '2017',
    summary:
      'My first AI project: I co-authored a paper and built a prototype of a vehicle safety system that detects driver drowsiness and fatigue using image recognition.',
    points: ['Image recognition pipeline', 'Real-time alerting prototype'],
    stack: ['Computer vision', 'Prototyping'],
  },
];

export const capabilities = [
  {
    title: 'AI engineering',
    body: 'LLM-powered features that hold up in production: conversational and agentic UX, grounding answers in real data, and the guardrails that make it safe for a brand.',
    items: ['GenAI chat in production', 'Agentic UX', 'Retrieval & grounding', 'Prompt design & evaluation'],
  },
  {
    title: 'Forward-deployed',
    body: 'I’m most useful in the room with the people who have the problem. I translate messy business needs into specs, prototypes and shipped software.',
    items: ['Client discovery', 'Business → spec', 'Rapid prototyping', 'Stakeholder alignment'],
  },
  {
    title: 'Architecture',
    body: 'I design systems that a team can actually build and maintain. That means specs, trade-offs and migration plans that keep shipping while the ground moves.',
    items: ['System design', 'Technical specs', 'Legacy migrations', 'Code review & hiring'],
  },
  {
    title: 'Product engineering',
    body: 'Years of frontend craft: fast, accessible, well-tested interfaces. That’s the layer where AI products succeed or fail with users.',
    items: ['TypeScript', 'Vue 3 · React · Angular', 'Vite · Vitest', 'Accessibility'],
  },
];

export interface Role {
  company: string;
  role: string;
  period: string;
  description: string;
  tags: string[];
}

export const experience: Role[] = [
  {
    company: 'Mercedes-Benz.io',
    role: 'Application Architect, Search Result Page',
    period: 'Jul 2025 – Present',
    description:
      'Application Architect for the Search Result Page, aligning technical solutions with business objectives. I write detailed software specifications and work across teams.',
    tags: ['Architecture', 'System Design', 'TypeScript'],
  },
  {
    company: 'Mercedes-Benz.io',
    role: 'Senior Frontend Engineer, Search Result Page',
    period: 'Sep 2024 – Present',
    description:
      'Led development of a product serving 500k+ monthly users across 30+ countries. Designed and led the new Generative AI Chat used across the entire website.',
    tags: ['GenAI', 'Vue 3', 'Leadership'],
  },
  {
    company: 'Mercedes-Benz.io',
    role: 'Senior Frontend Engineer, GPME & Seller.Center',
    period: 'Mar 2024 – Sep 2024',
    description:
      'Led the migration from AngularJS to Vue 3 (Vite, Pinia, Vitest) during a critical go-live. Mentored peers and contributed to architectural decisions.',
    tags: ['Vue 3', 'Migration', 'Mentoring'],
  },
  {
    company: 'Mercedes-Benz.io',
    role: 'Frontend Engineer, GPME & Seller.Center',
    period: 'Apr 2022 – Mar 2024',
    description:
      'Delivered maintainable code with 80%+ test coverage and pixel-perfect responsive interfaces. Supported hiring through code evaluations and technical interviews.',
    tags: ['Vue.js', 'Testing', 'Hiring'],
  },
  {
    company: 'Multivision (@ Vortal)',
    role: 'Frontend Engineer',
    period: 'Aug 2021 – Mar 2022',
    description:
      'Advised on strategic technology choices. Architected and launched new features with PMs, developers and designers.',
    tags: ['Product', 'Architecture'],
  },
  {
    company: 'Crowdform',
    role: 'Frontend Engineer',
    period: 'Feb 2021 – Aug 2021',
    description:
      'Built and launched features across several projects at once, working with data analysts and cross-functional teams.',
    tags: ['React', 'Remote'],
  },
  {
    company: 'Halliburton',
    role: 'Application Engineer',
    period: 'Sep 2019 – Feb 2021',
    description:
      'Frontend focal point on a $1M+ Oil & Gas product. Implemented reactive programming and led client meetings to translate business needs.',
    tags: ['Angular', 'AWS', 'Client-facing'],
  },
];

export const education = [
  { school: 'UFRJ, Universidade Federal do Rio de Janeiro', detail: 'MBA, Software Engineering', period: '2020 – 2021' },
  { school: 'Faculdade Católica Salesiana', detail: 'Undergraduate degree', period: '2013 – 2018' },
];

export const recognition = [
  { title: 'Landmark Developer Team Rising Star', org: 'Halliburton', year: '2020' },
  { title: 'Honorable mention, Brazilian Mathematics Olympiad', org: 'CNPq', year: '2006' },
];

export const articles = [
  {
    title: 'Habilidades e atitudes que vão te ajudar a dar o próximo passo na sua carreira',
    blurb: 'The skills and attitudes that helped me move up in my career, and how you can use them to take your next step. (Portuguese)',
    url: 'https://medium.com/@raphaelmarques77/habilidades-e-atitudes-que-v%C3%A3o-te-ajudar-a-dar-o-pr%C3%B3ximo-passo-na-sua-carreira-ad7e4e9d58a5',
    lang: 'PT',
  },
];

export const workedWith = ['Mercedes-Benz', 'Halliburton', 'Shell', 'Petrobras', 'Vortal', 'Crowdform'];
