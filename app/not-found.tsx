import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="notfound">
      <h1>404</h1>
      <p className="muted">This page doesn’t exist. The site moved to a single page with a case study per project.</p>
      <Link className="btn-plain btn" href="/">Back to home</Link>
    </main>
  );
}
