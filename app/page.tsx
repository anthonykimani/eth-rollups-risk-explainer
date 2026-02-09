import Link from "next/link";
import { formatPercent, formatUsdCompact } from "@/lib/format";
import { getProjects } from "@/lib/l2beat";

export const revalidate = 3600;

export default async function Home() {
  const projects = await getProjects();

  return (
    <div className="page">
      <section className="hero">
        <div className="container hero-inner">
          <div>
            <p className="eyebrow">L2 risk labels, decoded</p>
            <h1>Understand L2 risk labels in plain English.</h1>
            <p className="lead">
              Each project has a set of risk labels on L2BEAT. This explainer turns
              those labels into readable summaries, and links you to the exact
              descriptions per chain.
            </p>
            <div className="hero-actions">
              <Link className="button primary" href="/labels">
                Browse Labels
              </Link>
              <a className="button ghost" href="https://l2beat.com/scaling/risk" target="_blank" rel="noreferrer">
                Open L2BEAT Risk
              </a>
            </div>
          </div>
          <div className="hero-card">
            <h3>What you get</h3>
            <ul>
              <li>Label definitions mapped to projects</li>
              <li>Per-project risk summaries with warnings</li>
              <li>Direct links to L2BEAT sources</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container section-header">
          <div>
            <h2>Projects</h2>
            <p className="muted">Sorted by total value secured (TVS).</p>
          </div>
          <Link className="text-link" href="/labels">
            Explore labels →
          </Link>
        </div>

        <div className="container project-grid">
          {projects.map((project) => (
            <Link key={project.slug} className="project-card" href={`/projects/${project.slug}`}>
              <div className="project-card-header">
                <div>
                  <h3>{project.name}</h3>
                  <p className="muted">{project.stage ?? "Stage not listed"}</p>
                </div>
                <span className="pill">{project.category ?? project.type ?? "Scaling"}</span>
              </div>
              <div className="project-metrics">
                <div>
                  <p className="metric-label">TVS</p>
                  <p className="metric-value">
                    {formatUsdCompact(project.tvs?.breakdown?.total)}
                  </p>
                </div>
                <div>
                  <p className="metric-label">7d</p>
                  <p className="metric-value">
                    {formatPercent(project.tvs?.change7d)}
                  </p>
                </div>
              </div>
              <div className="risk-chips">
                {(project.risks ?? []).slice(0, 3).map((risk) => (
                  <span key={`${project.slug}-${risk.name}`} className={`chip ${risk.sentiment}`}>
                    {risk.name}: {risk.value}
                  </span>
                ))}
              </div>
              <span className="text-link">View risk summary →</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
