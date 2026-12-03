import { profile } from '../data/profile';
import Reveal from './Reveal';
import './Contact.css';

const channels = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { label: 'LinkedIn', value: 'in/raphaelmarques77', href: profile.linkedin, external: true },
  { label: 'Medium', value: '@raphaelmarques77', href: profile.medium, external: true },
];

export default function Contact() {
  return (
    <section className="section contact" id="contact">
      <div className="container">
        <Reveal className="contact-panel">
          <span className="eyebrow">Contact</span>
          <h2 className="contact-title">
            Building something with AI
            <br />
            that has to <span className="serif accent">work for real users?</span>
          </h2>
          <p className="contact-lede">
            I’m always up for a conversation about putting LLMs and agents in front of real customers: what works, what breaks, and how to own the last mile. Reach out to swap notes, collaborate, or invite me to speak.
          </p>
          <div className="contact-actions">
            <a className="btn btn-primary" href={`mailto:${profile.email}`}>
              Say hello
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
          <ul className="contact-channels">
            {channels.map((c) => (
              <li key={c.label}>
                <a href={c.href} {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                  <span className="contact-channel-label">{c.label}</span>
                  <span className="contact-channel-value">{c.value}</span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
