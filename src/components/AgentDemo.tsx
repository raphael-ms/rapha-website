import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { useReducedMotion } from 'framer-motion';
import { Bm25Index, tokenize, type Hit } from '../agent/retrieval';
import { knowledge, suggestions } from '../agent/knowledge';
import Reveal from './Reveal';
import { track } from '../lib/analytics';
import './AgentDemo.css';

type Msg = { id: number; role: 'user' | 'agent'; text: string; sources?: string[]; streaming?: boolean };

type Step =
  | { kind: 'plan'; tokens: string[] }
  | { kind: 'retrieve'; hits: Hit[]; ms: number; corpus: number }
  | { kind: 'respond'; grounded: boolean; sources: number };

const MIN_SCORE = 1.2;
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

const FALLBACK =
  'I don’t have that in my knowledge base, and a good agent says so instead of guessing. Try asking about his AI work, clients, stack or career, or just email him.';

let nextId = 1;

export default function AgentDemo() {
  const index = useMemo(() => new Bm25Index(knowledge), []);
  const reduce = useReducedMotion();
  const [messages, setMessages] = useState<Msg[]>([
    {
      id: 0,
      role: 'agent',
      text: 'Hi, I’m a tiny retrieval agent that knows Raphael’s career. Ask me anything, or pick a question below.',
    },
  ]);
  const [steps, setSteps] = useState<Step[]>([]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const logRef = useRef<HTMLDivElement>(null);
  const alive = useRef(true);

  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);

  useEffect(() => {
    const el = logRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages]);

  async function ask(question: string, source: 'suggestion' | 'typed') {
    const q = question.trim();
    if (!q || busy) return;
    setBusy(true);
    setInput('');
    setMessages((m) => [...m, { id: nextId++, role: 'user', text: q }]);
    setSteps([]);
    const pause = (ms: number) => (reduce ? Promise.resolve() : sleep(ms));

    // 1. Plan: normalise the query.
    await pause(250);
    setSteps([{ kind: 'plan', tokens: tokenize(q) }]);

    // 2. Retrieve: BM25 over the knowledge base (timed for real).
    await pause(450);
    const { hits, ms } = index.timedSearch(q, 3);
    setSteps((s) => [...s, { kind: 'retrieve', hits, ms, corpus: index.size }]);

    // 3. Respond: only if grounded.
    await pause(450);
    const top = hits[0];
    const grounded = !!top && top.score >= MIN_SCORE;
    const answer = grounded ? top.doc.answer : FALLBACK;
    const sources = grounded ? hits.filter((h) => h.score >= MIN_SCORE && h.score >= top.score * 0.6).slice(0, 2).map((h) => h.doc.title) : [];
    setSteps((s) => [...s, { kind: 'respond', grounded, sources: sources.length }]);
    // Only metadata: the question text itself never leaves the browser.
    track('agent_question', { source, grounded, top_doc: grounded ? top.doc.id : 'none' });

    const id = nextId++;
    setMessages((m) => [...m, { id, role: 'agent', text: '', streaming: true }]);

    if (reduce) {
      setMessages((m) => m.map((x) => (x.id === id ? { ...x, text: answer, sources, streaming: false } : x)));
    } else {
      // Stream it in word by word, like a model would.
      const words = answer.split(/(\s+)/);
      let acc = '';
      for (const w of words) {
        if (!alive.current) return;
        acc += w;
        const text = acc;
        setMessages((m) => m.map((x) => (x.id === id ? { ...x, text } : x)));
        await sleep(w.trim() ? 18 : 0);
      }
      setMessages((m) => m.map((x) => (x.id === id ? { ...x, sources, streaming: false } : x)));
    }
    setBusy(false);
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    void ask(input, 'typed');
  };

  return (
    <section className="section agent" id="agent">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">Live demo</span>
          <h2 className="section-title">
            Don’t just read my CV. <span className="serif accent">Interrogate it.</span>
          </h2>
          <p className="section-lede">
            A small retrieval agent I built for this site. It runs entirely in your browser: BM25 search over a
            hand-written knowledge base, grounded answers with sources, and a visible reasoning trace. No API calls, and
            your questions never leave the page. Just the mechanics behind the RAG systems I build.
          </p>
        </Reveal>

        <Reveal className="agent-shell" delay={0.1}>
          <div className="agent-bar">
            <span className="agent-dots" aria-hidden>
              <i />
              <i />
              <i />
            </span>
            <span className="agent-bar-title">raphael-agent · v1</span>
            <span className="agent-bar-status" data-busy={busy}>
              {busy ? 'thinking…' : 'ready'}
            </span>
          </div>

          <div className="agent-body">
            <div className="agent-chat">
              <div className="agent-log" ref={logRef} aria-live="polite">
                {messages.map((m) => (
                  <div key={m.id} className={`agent-msg agent-msg-${m.role}`}>
                    <p>
                      {m.text}
                      {m.streaming && <span className="agent-cursor" aria-hidden />}
                    </p>
                    {m.sources && m.sources.length > 0 && (
                      <div className="agent-sources">
                        {m.sources.map((s) => (
                          <span key={s} className="agent-source">
                            ↳ {s}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="agent-suggestions">
                {suggestions.map((s) => (
                  <button key={s} type="button" className="agent-suggestion" onClick={() => void ask(s, 'suggestion')} disabled={busy}>
                    {s}
                  </button>
                ))}
              </div>

              <form className="agent-input" onSubmit={onSubmit}>
                <label htmlFor="agent-q" className="sr-only">
                  Ask a question about Raphael
                </label>
                <span className="agent-prompt" aria-hidden>
                  ›
                </span>
                <input
                  id="agent-q"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about his AI work, clients, stack…"
                  autoComplete="off"
                  disabled={busy}
                />
                <button type="submit" disabled={busy || !input.trim()} aria-label="Send">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
                    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </form>
            </div>

            <aside className="agent-trace" aria-label="Agent reasoning trace">
              <div className="agent-trace-head">trace</div>
              {steps.length === 0 && (
                <p className="agent-trace-empty">Ask something to see each step: plan → retrieve → respond.</p>
              )}
              <ol>
                {steps.map((s, i) => (
                  <li key={i} className="trace-step">
                    {s.kind === 'plan' && (
                      <>
                        <span className="trace-label">plan</span>
                        <span className="trace-detail">
                          tokens [{s.tokens.map((t) => `"${t}"`).join(', ') || '∅'}]
                        </span>
                      </>
                    )}
                    {s.kind === 'retrieve' && (
                      <>
                        <span className="trace-label">retrieve</span>
                        <span className="trace-detail">
                          bm25 · {s.corpus} docs · {s.ms.toFixed(2)}ms
                        </span>
                        <ul className="trace-hits">
                          {s.hits.length === 0 && <li className="trace-hit-none">no matches</li>}
                          {s.hits.map((h) => (
                            <li key={h.doc.id} data-pass={h.score >= MIN_SCORE}>
                              <span className="trace-score">{h.score.toFixed(2)}</span>
                              <span className="trace-bar" style={{ width: `${Math.min(100, (h.score / (s.hits[0]?.score || 1)) * 100)}%` }} />
                              <span className="trace-title">{h.doc.title}</span>
                            </li>
                          ))}
                        </ul>
                      </>
                    )}
                    {s.kind === 'respond' && (
                      <>
                        <span className="trace-label">respond</span>
                        <span className="trace-detail">
                          {s.grounded ? `grounded in ${s.sources} source${s.sources === 1 ? '' : 's'}` : `below threshold ${MIN_SCORE} → decline`}
                        </span>
                      </>
                    )}
                  </li>
                ))}
              </ol>
            </aside>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
