import Link from "next/link";
import { notFound } from "next/navigation";
import { buildLabelGroups } from "@/lib/labels";
import { getProjects } from "@/lib/l2beat";

export const revalidate = 3600;
export const dynamicParams = false;

export async function generateStaticParams() {
  const projects = await getProjects();
  const labels = buildLabelGroups(projects);
  return labels.map((label) => ({ slug: label.slug }));
}

export default async function LabelPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const projects = await getProjects();
  const labels = buildLabelGroups(projects);
  const label = labels.find((item) => item.slug === slug);

  if (!label) {
    notFound();
  }

  return (
    <div className="page">
      <section className="section">
        <div className="container section-header">
          <div>
            <Link className="text-link" href="/labels">
              ← Back to labels
            </Link>
            <h1>{label.name}</h1>
            <p className="muted">
              Project-specific descriptions for the “{label.name}” label.
            </p>
          </div>
          <Link className="text-link" href="/">
            All projects →
          </Link>
        </div>

        <div className="container label-detail-grid">
          {label.entries.map((entry) => (
            <div key={`${entry.projectSlug}-${entry.risk.name}`} className="risk-card">
              <div className="risk-card-header">
                <div>
                  <h3>{entry.projectName}</h3>
                  <p className="muted">Value: {entry.risk.value}</p>
                </div>
                <span className={`pill ${entry.risk.sentiment}`}>{entry.risk.sentiment}</span>
              </div>
              <p>{entry.risk.description}</p>
              {entry.risk.warning ? (
                <div className={`warning ${entry.risk.warning.sentiment}`}>
                  <strong>Warning:</strong> {entry.risk.warning.value}
                </div>
              ) : null}
              <Link className="text-link" href={`/projects/${entry.projectSlug}`}>
                View project →
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
