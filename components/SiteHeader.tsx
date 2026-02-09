import Link from "next/link";

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link className="logo" href="/">
          Risk Label Explainer
        </Link>
        <nav className="nav">
          <Link href="/labels">Labels</Link>
          <Link href="/">Projects</Link>
          <a href="https://l2beat.com/scaling/risk" target="_blank" rel="noreferrer">
            L2BEAT Risk Page
          </a>
        </nav>
      </div>
    </header>
  );
}
