import { capabilities } from '../data/profile';
import Reveal from './Reveal';
import './Capabilities.css';

export default function Capabilities() {
  return (
    <section className="section capabilities" id="about">
      <div className="container">
        <div className="cap-layout">
          <Reveal className="section-head cap-head">
            <span className="eyebrow">What I bring</span>
            <h2 className="section-title">
              The engineer you put <span className="serif accent">in the room</span> with the customer.
            </h2>
            <p className="section-lede">
              Most AI projects don’t fail on the model. They fail on the last mile: unclear problems, unhappy
              stakeholders, UX nobody trusts. My whole career has been that last mile, from client meetings in Oil &amp;
              Gas to a GenAI chat on one of the world’s best-known car brands.
            </p>
          </Reveal>

          <div className="cap-grid">
            {capabilities.map((c, i) => (
              <Reveal key={c.title} className="cap-card" delay={i * 0.06}>
                <span className="cap-index">0{i + 1}</span>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
                <ul>
                  {c.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
