import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found">
      <div className="shell">
        <p className="section-label">404 / PAGE NOT FOUND</p>
        <h1>That page has<br/><em>moved.</em></h1>
        <p>The page may have been renamed or removed. Continue from the homepage or explore AI infrastructure services.</p>
        <div className="not-found-actions">
          <Link className="retainer-button retainer-button-primary" href="/">Go home</Link>
          <Link className="retainer-button retainer-button-secondary" href="/guides/ai-infrastructure-for-startups">Read the AI Infra Guide</Link>
        </div>
      </div>
    </main>
  );
}
