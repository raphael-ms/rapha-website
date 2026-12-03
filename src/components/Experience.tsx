import { education, experience, recognition } from '../data/profile';
import Reveal from './Reveal';
import './Experience.css';

export default function Experience() {
  return (
    <section className="section experience" id="experience">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">Career</span>
          <h2 className="section-title">
            Seven years, <span className="serif accent">one through-line:</span> bridging business and tech.
          </h2>
        </Reveal>

        <ol className="exp-list">
          {experience.map((e, i) => (
            <Reveal as="li" key={`${e.company}-${e.period}`} className="exp-item" delay={Math.min(i * 0.04, 0.2)}>
              <span className="exp-period">{e.period}</span>
              <div className="exp-main">
                <h3>{e.role}</h3>
                <span className="exp-company">{e.company}</span>
                <p>{e.description}</p>
              </div>
              <div className="exp-tags">
                {e.tags.map((t) => (
                  <span key={t} className="chip">
                    {t}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </ol>

        <div className="exp-extra">
          <Reveal className="exp-extra-col">
            <h4>Education</h4>
            <ul>
              {education.map((ed) => (
                <li key={ed.school}>
                  <strong>{ed.detail}</strong>
                  <span>{ed.school}</span>
                  <span className="exp-extra-year">{ed.period}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal className="exp-extra-col" delay={0.08}>
            <h4>Recognition</h4>
            <ul>
              {recognition.map((r) => (
                <li key={r.title}>
                  <strong>{r.title}</strong>
                  <span>{r.org}</span>
                  <span className="exp-extra-year">{r.year}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
