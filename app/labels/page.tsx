import Link from "next/link";
import { buildLabelGroups } from "@/lib/labels";
import { getProjects } from "@/lib/l2beat";

export const revalidate = 3600;

export default async function LabelsPage() {
  const projects = await getProjects();
  const labels = buildLabelGroups(projects);

  return (
    <div className="page">
      <section className="section">
        <div className="container section-header">
          <div>
            <h1>Risk labels</h1>
            <p className="muted">
              Each label appears across many projects. Click a label to see how it is described.
            </p>
          </div>
          <Link className="text-link" href="/">
            Back to projects →
          </Link>
        </div>

        <div className="container label-grid">
          {labels.map((label) => (
            <Link key={label.slug} className="label-card" href={`/labels/${label.slug}`}>
              <h3>{label.name}</h3>
              <p className="muted">{label.entries.length} projects</p>
              <span className="text-link">View label →</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
