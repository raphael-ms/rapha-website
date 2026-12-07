// Build-time only: scripts/prerender.mjs imports this bundle to write static HTML and llms.txt,
// so search engines and AI crawlers that don't execute JavaScript still see the full content.
import { renderToString } from 'react-dom/server';
import App from './App';
import { knowledge } from './agent/knowledge';
import { profile, metrics, caseStudies, capabilities, experience, education, recognition, articles, workedWith } from './data/profile';

export const SITE_URL = import.meta.env.VITE_SITE_URL;

export function render() {
  return renderToString(<App />);
}

/** llms.txt (https://llmstxt.org): a plain-markdown summary for LLMs and answer engines. */
export function llmsTxt() {
  const lines: string[] = [];
  const p = (s = '') => lines.push(s);

  p(`# ${profile.name}`);
  p();
  p(
    `> ${profile.name} is an AI Engineer and Application Architect based in ${profile.location}, with ${profile.yearsShipping} years shipping production software. He designed and led the Generative AI chat used across the Mercedes-Benz website.`,
  );
  p();
  p(`- Website: ${SITE_URL}`);
  p(`- LinkedIn: ${profile.linkedin}`);
  p(`- Medium: ${profile.medium}`);
  p(`- Email: ${profile.email}`);
  p(`- Worked with: ${workedWith.join(', ')}`);
  p();

  p('## Key facts');
  p();
  for (const m of metrics) p(`- ${m.value} ${m.label}`);
  p();

  p('## Selected work');
  p();
  for (const c of caseStudies) {
    p(`### ${c.title} (${c.org}, ${c.year})`);
    p();
    p(c.summary);
    p();
    for (const pt of c.points) p(`- ${pt}`);
    p(`- Stack: ${c.stack.join(', ')}`);
    p();
  }

  p('## Capabilities');
  p();
  for (const c of capabilities) p(`- **${c.title}**: ${c.body} (${c.items.join(', ')})`);
  p();

  p('## Experience');
  p();
  for (const r of experience) p(`- **${r.role}**, ${r.company} (${r.period}): ${r.description}`);
  p();

  p('## Education');
  p();
  for (const e of education) p(`- ${e.detail}, ${e.school} (${e.period})`);
  p();

  p('## Recognition');
  p();
  for (const r of recognition) p(`- ${r.title}, ${r.org} (${r.year})`);
  p();

  p('## Writing');
  p();
  for (const a of articles) p(`- [${a.title}](${a.url}): ${a.blurb}`);
  p();

  p('## Questions and answers');
  p();
  for (const k of knowledge) {
    p(`### ${k.title}`);
    p();
    p(k.answer);
    p();
  }

  return lines.join('\n');
}
