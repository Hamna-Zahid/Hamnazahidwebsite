import Image from "next/image";
import Link from "next/link";
import EmailButton from "./email-button";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Compass,
  Instagram,
  Layers,
  Linkedin,
  Mail,
  ShieldCheck,
  Twitter,
  Youtube
} from "lucide-react";
import portrait from "./portrait.png";
import ExperienceList from "./experience-list";
import FAQList from "./faq-list";

const calendlyUrl = "https://calendly.com/ask-hamnazahid/new-meeting";

const services = [
  {
    badge: "Plan 01 · Build",
    title: "Build the Agent Fleet",
    cadence: "Project-based · Fixed price or milestones",
    summary:
      "Take a new multi-agent system from architecture to cloud production with isolated runtimes, durable state, and clear delivery milestones.",
    cta: "Scope a Build",
    points: [
      "Multi-agent mesh via MCP (tools) & A2A (delegation)",
      "Cloud deployment (AgentCore, Cloudflare, Vertex, or EKS)",
      "Isolated Firecracker microVM sandboxes & secret gateways",
      "Durable execution (Temporal / Restate) for crash recovery",
      "Per-agent identity, guardrails & trajectory evaluations",
      "Terraform IaC, CI/CD & clean team handover"
    ]
  },
  {
    badge: "Plan 02 · Manage",
    title: "Manage the AI Fleet",
    cadence: "Monthly retainer · Operations & reliability",
    summary:
      "Ongoing operations and reliability stewardship for live cloud agent fleets—keeping latency low, upgrades safe, and production calm.",
    cta: "Start a Retainer",
    points: [
      "Continuous stewardship for live cloud agent fleets",
      "OpenTelemetry tracing, alerts & anomaly detection",
      "Incident triage, loop fixes & quarantine kill-switches",
      "Safe MCP, runtime & model upgrades with eval checks",
      "Latency, cold-start & tiered compute optimization",
      "Scheduled reviews & async Slack / GitHub support"
    ]
  },
  {
    badge: "Plan 03 · Fractional",
    title: "Fractional AI Engineer",
    cadence: "Monthly embedded partner · Build + Manage",
    summary:
      "Embed a senior AI engineer directly inside your startup team to continuously build your AI product and manage its production fleet.",
    cta: "Hire Fractionally",
    points: [
      "Embedded product engineering (Build + Manage combined)",
      "Ship new agent capabilities & custom models every sprint",
      "End-to-end architecture across agents, voice & serving",
      "Full production ownership, evals & cloud reliability",
      "Direct Slack, GitHub PRs & sprint planning overlap",
      "Month-to-month flexibility without full-time overhead"
    ]
  }
];
const processSteps = [
  {
    step: "01 / DISCOVERY",
    title: "Architecture & Alignment",
    description:
      "We start with a focused strategy call to review where your AI agents, models, or retrieval pipelines sit today—identifying reliability bottlenecks, hidden latency, and unclear boundaries."
  },
  {
    step: "02 / STABILIZATION",
    title: "Audit & Production Foundation",
    description:
      "I embed directly inside your GitHub repositories and cloud stack to establish evaluation baselines, fix fragile orchestration or retrieval paths, and automate deployment hygiene."
  },
  {
    step: "03 / OWNERSHIP",
    title: "Ongoing Fractional Stewardship",
    description:
      "Month-to-month senior engineering leadership: shipping new AI capabilities, upgrading models safely against golden test sets, and keeping production calm as your product scales."
  }
];

const trustPillars = [
  {
    icon: Compass,
    title: "Judgment Over Hype",
    subtitle:
      "Thoughtful architectural choices built around what actually holds up in production—not fragile demo stacks."
  },
  {
    icon: Layers,
    title: "Full-Stack Ownership",
    subtitle:
      "One senior partner who understands data pipelines, vector retrieval, GPU serving, and agent orchestration together."
  },
  {
    icon: ShieldCheck,
    title: "Seamless Integration",
    subtitle:
      "Works directly inside your Slack, GitHub, and cloud environments with US, UK, and European overlap."
  }
];

const experience = [
  {
    period: "DEC 2026 — PRESENT",
    role: "Fractional AI & Infrastructure Engineer",
    company: "Independent Contractor",
    details: [
      "Partner with founders and engineering leaders on a fractional basis to architect, stabilize, and steward production AI agent fleets, custom models, and cloud infrastructure.",
      "Establish clear architectural boundaries across retrieval, orchestration, model serving, and evaluation—replacing reactive firefighting with steady reliability.",
      "Guide teams through model routing, inference tuning, and observability so AI products remain coherent and sustainable as usage grows."
    ]
  },
  {
    period: "AUG 2025 — DEC 2026",
    role: "Applied AI Engineer",
    company: "Datricx",
    details: [
      "Owned the architecture and delivery of production AI agents and multi-step workflow pipelines (LangGraph, n8n) with structured outputs, bounded retries, and tracing.",
      "Led real-time voice AI and GPU-backed serving efforts across vLLM, Triton Inference Server, Whisper, and Groq using continuous batching, quantization, and VAD tuning.",
      "Designed hybrid retrieval pipelines with pgvector and reranking alongside offline evaluation harnesses and golden test sets to prevent silent prompt regressions.",
      "Stewarded core ML workloads on Kubernetes (EKS) and Terraform with OpenTelemetry, Prometheus, and Grafana observability."
    ]
  },
  {
    period: "JUN 2023 — AUG 2025",
    role: "Data Engineer",
    company: "SilverTech Limited",
    details: [
      "Led cross-functional delivery of resilient data pipelines (Airflow, dbt, SQL) across AWS and GCP with clear data ownership and recovery standards.",
      "Architected distributed model serving and streaming workflows on GCP (BigQuery, Dataflow, GKE) and AWS (S3, Kinesis, ECS) using gRPC and Ray.",
      "Modernized centralized feature serving with Feast, Redis, and Delta Lake while standardizing containerization and operational runbooks across production services."
    ]
  },
  {
    company: "Brownfox Technologies",
    positions: [
      {
        period: "JUN 2021 — JAN 2022",
        role: "Software Engineer",
        details: [
          "Developed and maintained production software features across client engagements.",
          "Contributed to analytics pipelines and cloud services reliability."
        ]
      },
      {
        period: "JAN 2022 — JAN 2023",
        role: "Software Engineer Intern",
        details: [
          "Supported software engineering, testing, and application maintenance across core product tasks."
        ]
      }
    ]
  },
  {
    period: "FEB 2023 — JUN 2023",
    role: "Data Administrator",
    company: "Zong Franchise",
    details: [
      "Automated operational activation workflows through CRM and auto-dialer integrations.",
      "Maintained database integrity across daily synchronizations and reporting."
    ]
  }
];

const faqItems = [
  {
    question: "How does a fractional engagement work?",
    answer:
      "I join your team as an embedded senior AI and infrastructure partner on a month-to-month basis—helping you design, ship, and steward production agent fleets, custom models, and the cloud foundations underneath them."
  },
  {
    question: "Who do you typically partner with?",
    answer:
      "I work closely with founders, CTOs, and product engineering teams across the US, UK, and Europe who want experienced hands-on stewardship for live AI systems without waiting months for a full-time executive hire."
  },
  {
    question: "Can we work together internationally from Pakistan?",
    answer:
      "Yes. I work remotely with international teams from Pakistan (UTC+5) with dedicated overlap for US, UK, and EU hours. Engagements operate under a straightforward independent contractor agreement with confidentiality and full IP assignment—no sponsorship required."
  },
  {
    question: "Do you provide Form W-8BEN and standard agreements?",
    answer:
      "Yes. I provide a completed IRS Form W-8BEN for US companies, alongside mutual NDAs and clean intellectual property assignment so all architectures, models, and code remain entirely yours."
  },
  {
    question: "How do you integrate with an existing engineering team?",
    answer:
      "Directly inside your current GitHub repositories, cloud accounts, Slack channels, and sprint cadence—complementing your product engineers rather than creating an external silo."
  },
  {
    question: "What are your payment and notice terms?",
    answer:
      "Fractional retainers run month-to-month in USD with clear notice terms, keeping commitments straightforward and flexible as your roadmap evolves."
  },
  {
    question: "How do you keep AI agents and custom models reliable in production?",
    answer:
      "I treat AI systems with production SRE discipline: offline golden evaluation sets, retrieval precision checks, bounded tool and retry loops, OpenTelemetry tracing, and continuous latency and drift monitoring."
  }
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://hamnazahid.com/#website",
      url: "https://hamnazahid.com",
      name: "Hamna Zahid",
      inLanguage: "en-US",
      publisher: { "@id": "https://hamnazahid.com/#person" }
    },
    {
      "@type": "Person",
      "@id": "https://hamnazahid.com/#person",
      name: "Hamna Zahid",
      url: "https://hamnazahid.com",
      image: new URL(portrait.src, "https://hamnazahid.com").toString(),
      jobTitle: "Fractional AI Engineer",
      description:
        "Fractional AI Engineer partnering with teams to design, steward, and refine production AI agent fleets, custom models, and cloud infrastructure.",
      email: <EmailButton />,
      sameAs: [
        "https://www.linkedin.com/in/hamnazd/",
        "https://www.instagram.com/hamnazd/",
        "https://www.youtube.com/@Hamnazd",
        "https://x.com/Hamnazd"
      ]
    },
    {
      "@type": "FAQPage",
      "@id": "https://hamnazahid.com/#faq",
      mainEntity: faqItems.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer
        }
      }))
    }
  ]
};

export default function Home() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c")
        }}
      />

      <header className="topbar">
        <nav className="nav-group" aria-label="Primary navigation">
          <a href="#services">Services</a>
          <a href="#philosophy">Philosophy</a>
          <a href="#why-hamna">Standard</a>
        </nav>

        <a className="wordmark" href="#home">
          HAMNA ZAHID
        </a>

        <div className="nav-right">
          <nav className="nav-group" aria-label="Secondary navigation">
            <a href="#experience">Background</a>
            <a href="#faq">FAQ</a>
          </nav>
<EmailButton className="nav-btn nav-btn-solid" />
          <a
            className="nav-btn nav-btn-solid"
            href={calendlyUrl}
            target="_blank"
            rel="noreferrer"
          >
            Book a 1:1 Meeting
          </a>
        </div>
      </header>

      <section className="hero-band" id="home">
        <div className="hero-split">
          <div className="hero-media">
            <div className="portrait-stage">
              <Image
                src={portrait}
                alt="Portrait of Hamna Zahid, Fractional AI Engineer"
                priority
                sizes="(max-width: 980px) 100vw, 48vw"
              />
            </div>
          </div>

          <div className="hero-content">
            <div className="dark-pill">
              <span className="sage-mark">H</span>
              <span>AI Operations</span>
            </div>

            <h1>
              Fractional AI <em>Engineering</em>
            </h1>
            <p className="hero-subtitle">
              Experienced in Agent Fleets, Custom Models &amp; Production Infrastructure
            </p>

            <ul className="hero-checks">
              <li>
                <Check size={15} />
                <span>Deterministic multi-step AI agent fleets &amp; tool workflows</span>
              </li>
              <li>
                <Check size={15} />
                <span>Custom model serving, hybrid retrieval &amp; golden evaluations</span>
              </li>
              <li>
                <Check size={15} />
                <span>Embedded remote partnership across US, UK &amp; EU hours</span>
              </li>
            </ul>

            <div className="hero-cta-row">
              <a
                className="btn-white"
                href={calendlyUrl}
                target="_blank"
                rel="noreferrer"
              >
                REQUEST A CONSULTATION
              </a>
              <a className="hero-anchor" href="#practice">
                <span>Explore Services</span>
                <ArrowDown size={14} />
              </a>
            </div>

            <p className="hero-footnote">
              Month-to-month fractional retainers · W-8BEN, NDA &amp; full IP assignment included.
            </p>
          </div>
        </div>
      </section>

<section className="light-section" id="practice">
        <div className="shell">
          <div className="centered-header">
            <div className="kicker-badge">
              <span className="dark-mark">H</span>
              <span>ENGAGEMENT PLANS</span>
            </div>
            <h2>
              Three Ways to <em>Partner</em>
            </h2>
            <p>
              Whether you need a production multi-agent fleet architected from
              scratch, steady stewardship for live cloud agents, or a senior AI
              engineer embedded inside your startup—choose the plan built for
              your stage.
            </p>
            <a
              className="btn-espresso"
              href={calendlyUrl}
              target="_blank"
              rel="noreferrer"
            >
              REQUEST A CONSULTATION
            </a>
          </div>

          <div className="practice-table">
            {services.map((item) => (
              <article className="practice-col" key={item.title}>
                <div className="practice-col-head">
                  <div className="light-pill">
                    <span className="sage-mark">H</span>
                    <span>{item.badge}</span>
                  </div>
                  <p>{item.summary}</p>
                </div>

                <div className="practice-col-mid">
                  <h3>{item.title}</h3>
                  <span className="practice-cadence">{item.cadence}</span>
                  <a
                    className="btn-espresso-block"
                    href={calendlyUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {item.cta}
                  </a>
                </div>

                <ul className="practice-col-list">
                  {item.points.map((point) => (
                    <li key={point}>
                      <span className="check-circle" aria-hidden="true">
                        <Check size={11} />
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
<section className="light-section light-section-tinted" id="philosophy">
        <div className="shell narrow-shell">
          <div className="philosophy-split">
            <div>
              <div className="kicker-badge kicker-left">
                <span className="dark-mark">H</span>
                <span>PHILOSOPHY</span>
              </div>
              <h2>
                Clarity first. <em>Complexity only when earned.</em>
              </h2>
            </div>

            <div className="philosophy-prose">
              <p>
                Great AI infrastructure rarely feels loud. When architecture is
                designed with taste and restraint, models behave predictably,
                retrieval stays faithful to its source, and engineers spend their
                time shipping product rather than tending to fragile pipelines.
              </p>
              <p>
                With a background in Data Science and hands-on leadership across
                data platforms, real-time model serving, and agentic systems, I
                step in where experimentation ends and durable engineering
                begins—giving lean teams senior ownership without the overhead.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="light-section" id="why-hamna">
        <div className="shell">
          <div className="centered-header">
            <div className="kicker-badge">
              <span className="dark-mark">H</span>
              <span>ENGINEERING STANDARD</span>
            </div>
            <h2>
              Why Teams Trust My <em>Systems Craft</em>
            </h2>
            <p>
              Building production AI requires more than prompt tuning. It takes
              sound software engineering, disciplined evaluation, and the
              judgment to keep systems simple enough to operate reliably.
            </p>
          </div>

          <div className="trust-grid">
            {trustPillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <article className="trust-card" key={pillar.title}>
                  <span className="trust-icon" aria-hidden="true">
                    <Icon size={18} />
                  </span>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.subtitle}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      

      <section className="light-section" id="experience">
        <div className="shell narrow-shell">
          <div className="section-split-head">
            <div>
              <div className="kicker-badge kicker-left">
                <span className="dark-mark">H</span>
                <span>BACKGROUND</span>
              </div>
              <h2>
                Where I&apos;ve <em>Contributed</em>
              </h2>
            </div>
            <p className="muted">
              A steady progression from distributed data platforms and feature
              stores to real-time model serving and production AI agent fleets.
            </p>
          </div>
          <ExperienceList experiences={experience} />
        </div>
      </section>

      <section className="light-section light-section-tinted" id="faq">
        <div className="shell narrow-shell">
          <div className="section-split-head">
            <div>
              <div className="kicker-badge kicker-left">
                <span className="dark-mark">H</span>
                <span>WORKING TOGETHER</span>
              </div>
              <h2>
                Questions, <em>Answered</em>
              </h2>
            </div>
            <p className="muted">
              Clear answers on fractional retainers, international contracting,
              W-8BEN onboarding, and team collaboration.
            </p>
          </div>
          <FAQList items={faqItems} />
        </div>
      </section>

      <section className="closing" id="contact">
        <div className="closing-inner shell">
          <div className="closing-split">
            <div className="closing-copy">
              <div className="dark-pill">
                <span className="sage-mark">H</span>
                <span>Let&apos;s Begin</span>
              </div>
              <h2>
                Let&apos;s build something <em>worth relying on</em>
              </h2>
              <p>
                Tell me where your AI systems stand today. Together we will bring
                clarity, steadiness, and architectural confidence to your roadmap.
              </p>
              <div className="closing-actions">
                <a
                  className="btn-white"
                  href={calendlyUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  REQUEST A CONSULTATION
                </a>
                <a
                  className="btn-dark-outline"
                  href="https://www.linkedin.com/in/hamnazd/"
                  target="_blank"
                  rel="noreferrer"
                >
                  CONNECT ON LINKEDIN <ArrowUpRight size={14} />
                </a>
              </div>
            </div>

            <aside className="engagement-panel" aria-label="Engagement details">
              <h3>ENGAGEMENT DETAILS</h3>
              <dl className="engagement-list">
                <div>
                  <dt>FORMAT</dt>
                  <dd>Fractional AI Engineer · Month-to-Month Retainer</dd>
                </div>
                <div>
                  <dt>TIME ZONE &amp; COLLABORATION</dt>
                  <dd>Based in Pakistan (UTC+5) · US, UK &amp; EU Overlap</dd>
                </div>
                <div>
                  <dt>CONTRACTING</dt>
                  <dd>Independent Contractor · Form W-8BEN, NDA &amp; Full IP Assignment</dd>
                </div>
                <div>
                  <dt>DIRECT EMAIL</dt>
                  <dd>
                    <EmailButton className="nav-btn nav-btn-solid" />
                  </dd>
                </div>
              </dl>
            </aside>
          </div>

          <footer>
            <a className="wordmark" href="#home">
              HAMNA ZAHID
            </a>
            <span>© {new Date().getFullYear()} HAMNA ZAHID · ALL RIGHTS RESERVED</span>
            <div className="socials">
              <a
                href="https://www.linkedin.com/in/hamnazd/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <Linkedin size={16} />
              </a>
              <a
                href="https://www.instagram.com/hamnazd/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
              >
                <Instagram size={16} />
              </a>
              <a
                href="https://www.youtube.com/@Hamnazd"
                target="_blank"
                rel="noreferrer"
                aria-label="Youtube"
              >
                <Youtube size={16} />
              </a>
              <a
                href="https://x.com/Hamnazd"
                target="_blank"
                rel="noreferrer"
                aria-label="Twitter"
              >
                <Twitter size={16} />
              </a>
            </div>
          </footer>
        </div>
      </section>
    </main>
  );
}