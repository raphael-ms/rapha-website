import { articles, profile } from '../data/profile';
import Reveal from './Reveal';
import './Writing.css';

export default function Writing() {
  return (
    <section className="section writing" id="writing">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">Writing</span>
          <h2 className="section-title">
            Notes on engineering <span className="serif accent">and growing</span> as an engineer.
          </h2>
        </Reveal>

        <div className="writing-list">
          {articles.map((a) => (
            <Reveal key={a.url}>
              <a className="writing-item" href={a.url} target="_blank" rel="noopener noreferrer">
                <span className="writing-lang">{a.lang}</span>
                <div>
                  <h3>{a.title}</h3>
                  <p>{a.blurb}</p>
                </div>
                <span className="writing-arrow" aria-hidden>
                  ↗
                </span>
              </a>
            </Reveal>
          ))}
          <Reveal delay={0.06}>
            <a className="writing-more" href={profile.medium} target="_blank" rel="noopener noreferrer">
              All articles on Medium ↗
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
