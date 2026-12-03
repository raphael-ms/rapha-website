import { motion } from 'framer-motion';
import { metrics, workedWith } from '../data/profile';
import './Hero.css';

const ease = [0.16, 1, 0.3, 1] as const;

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-glow" aria-hidden />
      <div className="hero-grid" aria-hidden />

      <div className="container hero-inner">
        <div className="hero-copy">
          <motion.div
            className="hero-status"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
          >
            <span className="hero-status-dot" />
            Building agentic AI · Lisbon
          </motion.div>

          <motion.h1
            className="hero-title"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease }}
          >
            I turn AI into products
            <br />
            <span className="serif accent">people actually use.</span>
          </motion.h1>

          <motion.p
            className="hero-lede"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease }}
          >
            I’m <strong>Raphael Marques</strong>, engineer and application architect at Mercedes-Benz.io, where I
            designed and led the <strong>Generative AI chat</strong> now running across the whole website. For 7+ years I’ve
            worked between customers, business and code. Today my focus is{' '}
            <strong>AI engineering: taking LLMs and agents from demo to production.</strong>
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease }}
          >
            <a href="#agent" className="btn btn-primary">
              Interrogate my CV
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a href="#work" className="btn btn-ghost">
              See the work
            </a>
          </motion.div>
        </div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, y: 30, rotate: 2 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 1, delay: 0.2, ease }}
        >
          <div className="hero-photo">
            <img src="/profile-400.webp" alt="Portrait of Raphael Marques" width={320} height={320} loading="eager" />
          </div>

          <motion.pre
            className="hero-code"
            aria-label="Code card describing Raphael"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.7, ease }}
          >
            <span className="tok-kw">const</span> raphael <span className="tok-p">=</span> {'{'}
            {'\n'}  role<span className="tok-p">:</span> <span className="tok-str">"AI Engineer"</span>
            <span className="tok-p">,</span>
            {'\n'}  mode<span className="tok-p">:</span> <span className="tok-str">"forward-deployed"</span>
            <span className="tok-p">,</span>
            {'\n'}  shipped<span className="tok-p">:</span> <span className="tok-str">"GenAI chat @ MB.io"</span>
            <span className="tok-p">,</span>
            {'\n'}  ships<span className="tok-p">:</span> <span className="tok-kw">true</span>
            <span className="tok-p">,</span>
            {'\n'}
            {'}'}
            <span className="hero-caret" />
          </motion.pre>
        </motion.div>
      </div>

      <motion.div
        className="container hero-metrics"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.6 }}
      >
        {metrics.map((m) => (
          <div key={m.label} className="hero-metric">
            <span className="hero-metric-value">{m.value}</span>
            <span className="hero-metric-label">{m.label}</span>
          </div>
        ))}
      </motion.div>

      <motion.div
        className="container hero-logos"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.8 }}
      >
        <span className="hero-logos-label">Shipped for</span>
        <ul>
          {workedWith.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </motion.div>
    </section>
  );
}
