// A small, dependency-free BM25 retriever. It runs entirely in the browser.

export interface KbDoc {
  id: string;
  title: string;
  /** Text that gets indexed (keywords, phrasing people might use). */
  text: string;
  /** The grounded answer returned when this doc wins. */
  answer: string;
}

export interface Hit {
  doc: KbDoc;
  score: number;
}

const STOP = new Set(
  'a an the and or but of to in on at for with by from is are was were be been being do does did has have had he him his she her they them their it its this that these those what which who whom how why when where can could would should will i me my you your we our about as into any some tell show give more most also just so than then there here if not no yes raphael raphael\'s marques'.split(
    ' ',
  ),
);

// Collapse synonyms onto a canonical token so “LLM” finds “AI”.
const SYNONYMS: Record<string, string> = {
  llm: 'ai', llms: 'ai', genai: 'ai', gpt: 'ai', generative: 'ai', ml: 'ai', artificial: 'ai',
  intelligence: 'ai', chatbot: 'chat', assistant: 'chat', conversational: 'chat', agentic: 'agent',
  agents: 'agent', fde: 'forward', deployed: 'forward', customer: 'client', customers: 'client',
  clients: 'client', stakeholder: 'client', stakeholders: 'client', hire: 'contact', hiring: 'contact',
  email: 'contact', reach: 'contact', talk: 'contact', available: 'contact', job: 'contact',
  mercedes: 'mercedes', benz: 'mercedes', mbio: 'mercedes', stack: 'tech', technologies: 'tech',
  technology: 'tech', tools: 'tech', languages: 'language', speak: 'language', degree: 'education',
  university: 'education', studied: 'education', mba: 'education', study: 'education',
  architect: 'architecture', architecting: 'architecture', design: 'architecture',
  years: 'experience', career: 'experience', background: 'experience',
  lead: 'leadership', led: 'leadership', mentor: 'leadership', mentoring: 'leadership', team: 'leadership',
  vision: 'cv', image: 'cv', drowsiness: 'cv', research: 'cv', paper: 'cv',
  site: 'website', website: 'website',
  award: 'awards', prize: 'awards', recognized: 'awards', olympiad: 'awards',
  live: 'location', based: 'location', lisbon: 'location', portugal: 'location', remote: 'location',
  blog: 'writing', article: 'writing', medium: 'writing', write: 'writing',
  angularjs: 'migration', vue: 'vue', migrate: 'migration', legacy: 'migration',
};

function stem(w: string): string {
  if (w.length > 5 && w.endsWith('ing')) return w.slice(0, -3);
  if (w.length > 4 && w.endsWith('ed')) return w.slice(0, -2);
  if (w.length > 3 && w.endsWith('s') && !w.endsWith('ss')) return w.slice(0, -1);
  return w;
}

export function tokenize(input: string): string[] {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((t) => t && !STOP.has(t))
    .map((t) => SYNONYMS[t] ?? SYNONYMS[stem(t)] ?? stem(t));
}

export class Bm25Index {
  private docs: KbDoc[];
  private tfs: Map<string, number>[];
  private lens: number[];
  private df = new Map<string, number>();
  private avgLen: number;
  private k1 = 1.4;
  private b = 0.75;

  constructor(docs: KbDoc[]) {
    this.docs = docs;
    this.tfs = docs.map((d) => {
      // Title counts double: it's the strongest signal of what a doc is about.
      const tokens = [...tokenize(d.title), ...tokenize(d.title), ...tokenize(d.text)];
      const tf = new Map<string, number>();
      for (const t of tokens) tf.set(t, (tf.get(t) ?? 0) + 1);
      return tf;
    });
    this.lens = this.tfs.map((tf) => [...tf.values()].reduce((a, b) => a + b, 0));
    this.avgLen = this.lens.reduce((a, b) => a + b, 0) / Math.max(docs.length, 1);
    for (const tf of this.tfs) for (const t of tf.keys()) this.df.set(t, (this.df.get(t) ?? 0) + 1);
  }

  get size() {
    return this.docs.length;
  }

  /** Search and report how long it took, for the trace UI. */
  timedSearch(query: string, k = 3): { hits: Hit[]; ms: number } {
    const t0 = performance.now();
    const hits = this.search(query, k);
    return { hits, ms: performance.now() - t0 };
  }

  search(query: string, k = 3): Hit[] {
    const q = [...new Set(tokenize(query))];
    const N = this.docs.length;
    const hits = this.docs.map((doc, i) => {
      let score = 0;
      for (const t of q) {
        const f = this.tfs[i].get(t);
        if (!f) continue;
        const n = this.df.get(t) ?? 0;
        const idf = Math.log(1 + (N - n + 0.5) / (n + 0.5));
        score += idf * ((f * (this.k1 + 1)) / (f + this.k1 * (1 - this.b + (this.b * this.lens[i]) / this.avgLen)));
      }
      return { doc, score };
    });
    return hits.filter((h) => h.score > 0).sort((a, b) => b.score - a.score).slice(0, k);
  }
}
