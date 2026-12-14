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
      <header className="topbar">
        <Link className="wordmark" href="/">HZ<span>.</span></Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          <Link href="/#about">About</Link>
          <Link href="/#experience">Experience</Link>
          <Link href="/#work">Expertise</Link>
          <Link href="/#feedback">Client Feedback</Link>
        </nav>
        <a className="nav-contact" href={calendlyUrl} target="_blank" rel="noreferrer">
          Get in touch <ArrowUpRight size={14}/>
        </a>
      </header>

      <section className="expertise-hero shell">
        <Link className="expertise-back" href="/#work"><ArrowLeft size={14}/> All expertise</Link>
        <div className="section-label"><span>/</span> {props.eyebrow}</div>
        <div className="expertise-hero-grid">
          <h1>{props.title}<br/><em>{props.italicTitle}</em></h1>
          <p>{props.intro}</p>
        </div>
      </section>

      <section className="expertise-overview">
        <div className="shell expertise-overview-grid">
          <div className="section-label"><span>01</span> / OVERVIEW</div>
          <div className="expertise-copy">
            {props.overview.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </div>
      </section>

      <section className="expertise-section section shell">
        <div className="expertise-section-heading">
          <div className="section-label"><span>02</span> / CAPABILITIES</div>
          <h2>What I can<br/><em>help you build.</em></h2>
        </div>
        <div className="expertise-list">
          {props.capabilities.map((item, index) => (
            <div className="expertise-list-row" key={item}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <p>{item}</p>
              <ArrowUpRight size={17}/>
            </div>
          ))}
        </div>
      </section>

      <section className="expertise-approach">
        <div className="shell">
          <div className="expertise-section-heading">
            <div className="section-label"><span>03</span> / APPROACH</div>
            <h2>Built for<br/><em>production.</em></h2>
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

      <section className="expertise-section section shell">
        <div className="expertise-two-column">
          <div>
            <div className="section-label"><span>04</span> / OUTCOMES</div>
            <h2>What changes<br/><em>after the work.</em></h2>
            <ul className="expertise-checklist">
              {props.outcomes.map((item) => (
                <li key={item}><Check size={14}/><span>{item}</span></li>
              ))}
            </ul>
          </div>
          <aside className="expertise-tech">
            <div className="section-label">TECHNOLOGY STACK</div>
            <div className="expertise-tech-list">
              {props.technologies.map((item) => <span key={item}>{item}</span>)}
            </div>
          </aside>
        </div>
      </section>

      <section className="expertise-closing">
        <div className="shell expertise-closing-grid">
          <h2>Have a system<br/><em>to improve?</em></h2>
          <div>
            <p>Discuss scope, constraints and the outcome you need.</p>
            <a className="contact-button contact-button-primary" href={calendlyUrl} target="_blank" rel="noreferrer">
              Book a call <ArrowUpRight size={14}/>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
