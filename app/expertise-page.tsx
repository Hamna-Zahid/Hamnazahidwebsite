import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";

export type ExpertisePageProps = {
  eyebrow: string;
  title: string;
  italicTitle: string;
  intro: string;
  overview: string[];
  capabilities: string[];
  approach: string[];
  outcomes: string[];
  technologies: string[];
};

const calendlyUrl = "https://calendly.com/ask-hamnazahid/new-meeting";

export default function ExpertisePage(props: ExpertisePageProps) {
  return (
    <main>
      <header className="topbar subpage-header">
        <Link className="wordmark" href="/">HAMNA ZAHID</Link>
        <nav className="nav-group" aria-label="Main navigation">
          <Link href="/#practice">Practice</Link>
          <Link href="/#philosophy">Philosophy</Link>
          <Link href="/#experience">Background</Link>
          <Link href="/#faq">FAQ</Link>
        </nav>
        <a className="nav-btn nav-btn-solid" href={calendlyUrl} target="_blank" rel="noreferrer">
          GET STARTED
        </a>
      </header>

      <section className="expertise-hero">
        <div className="shell">
          <Link className="expertise-back" href="/#practice">
            <ArrowLeft size={14} /> All practice areas
          </Link>
          <div className="dark-pill">
            <span className="sage-mark">H</span>
            <span>{props.eyebrow}</span>
          </div>
          <div className="expertise-hero-grid">
            <h1>{props.title}<br /><em>{props.italicTitle}</em></h1>
            <p>{props.intro}</p>
          </div>
        </div>
      </section>

      <section className="expertise-overview">
        <div className="shell expertise-overview-grid">
          <div className="kicker-badge">
            <span className="dark-mark">H</span>
            <span>OVERVIEW</span>
          </div>
          <div className="expertise-copy">
            {props.overview.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </div>
      </section>

      <section className="expertise-section shell">
        <div className="expertise-section-heading">
          <div className="kicker-badge">
            <span className="dark-mark">H</span>
            <span>CAPABILITIES</span>
          </div>
          <h2>What I can<br /><em>help you build.</em></h2>
        </div>
        <div className="expertise-list">
          {props.capabilities.map((item, index) => (
            <div className="expertise-list-row" key={item}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <p>{item}</p>
              <ArrowUpRight size={17} />
            </div>
          ))}
        </div>
      </section>

      <section className="expertise-approach">
        <div className="shell">
          <div className="expertise-section-heading">
            <div className="kicker-badge">
              <span className="sage-mark">H</span>
              <span>APPROACH</span>
            </div>
            <h2>Built for<br /><em>production.</em></h2>
          </div>
          <div className="expertise-approach-grid">
            {props.approach.map((item, index) => (
              <article key={item}>
                <span>0{index + 1}</span>
                <p>{item}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="expertise-section shell">
        <div className="expertise-two-column">
          <div>
            <div className="kicker-badge">
              <span className="dark-mark">H</span>
              <span>OUTCOMES</span>
            </div>
            <h2>What changes<br /><em>after the work.</em></h2>
            <ul className="expertise-checklist">
              {props.outcomes.map((item) => (
                <li key={item}><Check size={14} /><span>{item}</span></li>
              ))}
            </ul>
          </div>
          <aside className="expertise-tech">
            <div className="kicker-badge">TECHNOLOGY STACK</div>
            <div className="expertise-tech-list">
              {props.technologies.map((item) => <span key={item}>{item}</span>)}
            </div>
          </aside>
        </div>
      </section>

      <section className="expertise-closing">
        <div className="shell expertise-closing-grid">
          <h2>Have a system<br /><em>to refine?</em></h2>
          <div>
            <p>Discuss scope, constraints, and the path forward.</p>
            <a className="btn-white" href={calendlyUrl} target="_blank" rel="noreferrer">
              REQUEST A CONSULTATION
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}