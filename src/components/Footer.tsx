import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>© {new Date().getFullYear()} Raphael Marques · Lisbon</span>
        <span>Designed &amp; built by hand: React, TypeScript, a homemade BM25 agent.</span>
      </div>
    </footer>
  );
}
