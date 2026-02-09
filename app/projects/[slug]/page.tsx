import Link from "next/link";
import { notFound } from "next/navigation";
import { formatPercent, formatUsdCompact } from "@/lib/format";
import { getProject, getProjectSlugs } from "@/lib/l2beat";
import { slugifyLabel } from "@/lib/labels";

export const revalidate = 3600;
export const dynamicParams = false;

export async function generateStaticParams() {
  const slugs = await getProjectSlugs();
  return slugs.map((slug) => ({ slug }));
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProject(slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="page">
      <section className="project-hero">
        <div className="container project-hero-inner">
          <div>
            <Link className="text-link" href="/">
              ← Back to projects
            </Link>
            <h1>{project.name}</h1>
            <p className="lead">
              {project.category ?? project.type ?? "Scaling project"} · {project.stage ?? "Stage not listed"}
            </p>
          </div>
          <div className="stats-card">
            <div>
              <p className="metric-label">Total value secured</p>
              <p className="metric-value">
                {formatUsdCompact(project.tvs?.breakdown?.total)}
              </p>
            </div>
            <div>
              <p className="metric-label">7d change</p>
              <p className="metric-value">
                {formatPercent(project.tvs?.change7d)}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container section-header">
          <div>
            <h2>Risk labels</h2>
            <p className="muted">
              These are the exact labels and descriptions surfaced on L2BEAT for this project.
            </p>
          </div>
          <a className="text-link" href={`https://l2beat.com/scaling/projects/${project.slug}`} target="_blank" rel="noreferrer">
            View on L2BEAT →
          </a>
        </div>

        <div className="container risk-list">
          {(project.risks ?? []).map((risk) => (
            <div key={`${project.slug}-${risk.name}`} className="risk-card">
              <div className="risk-card-header">
                <div>
                  <h3>{risk.name}</h3>
                  <p className="muted">Value: {risk.value}</p>
                </div>
                <span className={`pill ${risk.sentiment}`}>{risk.sentiment}</span>
              </div>
              <p>{risk.description}</p>
              {risk.warning ? (
                <div className={`warning ${risk.warning.sentiment}`}>
                  <strong>Warning:</strong> {risk.warning.value}
                </div>
              ) : null}
              <Link className="text-link" href={`/labels/${slugifyLabel(risk.name)}`}>
                See label across projects →
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
