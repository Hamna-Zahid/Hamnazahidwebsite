import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found">
      <div className="shell">
        <div className="dark-pill">
          <span className="sage-mark">H</span>
          <span>404 · Page Not Found</span>
        </div>
        <h1>That page has<br /><em>moved.</em></h1>
        <p>The page may have been renamed or removed. Continue from the homepage or explore practice areas.</p>
        <div className="not-found-actions">
          <Link className="btn-white" href="/">GO HOME</Link>
          <Link className="btn-dark-outline" href="/#practice">EXPLORE PRACTICE</Link>
        </div>
      </div>
    </main>
  );
}