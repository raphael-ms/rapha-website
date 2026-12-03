import { caseStudies } from '../data/profile';
import Reveal from './Reveal';
import './Work.css';

export default function Work() {
  const [featured, ...rest] = caseStudies;

  return (
    <section className="section work" id="work">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">Selected work</span>
          <h2 className="section-title">
            Real users, real constraints, <span className="serif accent">shipped.</span>
          </h2>
        </Reveal>

        <Reveal as="article" className="work-featured">
          <div className="work-featured-copy">
            <div className="work-meta">
              <span className="work-kicker">{featured.kicker}</span>
              <span>
                {featured.org} · {featured.year}
              </span>
            </div>
            <h3>{featured.title}</h3>
            <p>{featured.summary}</p>
            <ul className="work-points">
              {featured.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <div className="work-stack">
              {featured.stack.map((s) => (
                <span key={s} className="chip">
                  {s}
                </span>
              ))}
            </div>
          </div>
          <ChatMock />
        </Reveal>

        <div className="work-grid">
          {rest.map((c, i) => (
            <Reveal as="article" key={c.id} className="work-card" delay={i * 0.06}>
              <div className="work-meta">
                <span className="work-kicker">{c.kicker}</span>
                <span>{c.year}</span>
              </div>
              <h3>{c.title}</h3>
              <span className="work-org">{c.org}</span>
              <p>{c.summary}</p>
              <div className="work-stack">
                {c.stack.map((s) => (
                  <span key={s} className="chip">
                    {s}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Abstract illustration of a conversational UI. It shows the shape of the work, not the product. */
function ChatMock() {
  return (
    <div className="chat-mock" aria-hidden>
      <div className="chat-mock-bubble chat-mock-user">Which model fits a family of five?</div>
      <div className="chat-mock-bubble chat-mock-ai">
        <span className="chat-mock-line" style={{ width: '92%' }} />
        <span className="chat-mock-line" style={{ width: '78%' }} />
        <span className="chat-mock-line" style={{ width: '55%' }} />
        <div className="chat-mock-cards">
          <span />
          <span />
        </div>
      </div>
      <div className="chat-mock-typing">
        <i />
        <i />
        <i />
      </div>
      <div className="chat-mock-note">Illustrative, not a product screenshot</div>
    </div>
  );
}
