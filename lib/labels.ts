import type { ProjectSummary, RiskItem } from "@/lib/l2beat";

export type LabelEntry = {
  projectName: string;
  projectSlug: string;
  risk: RiskItem;
};

export type LabelGroup = {
  name: string;
  slug: string;
  entries: LabelEntry[];
};

export function slugifyLabel(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+/, "")
    .replace(/-+$/, "");
}

export function buildLabelGroups(projects: ProjectSummary[]): LabelGroup[] {
  const groups = new Map<string, LabelGroup>();

  for (const project of projects) {
    for (const risk of project.risks ?? []) {
      const slug = slugifyLabel(risk.name);
      const existing = groups.get(slug);
      const entry: LabelEntry = {
        projectName: project.name,
        projectSlug: project.slug,
        risk,
      };

      if (existing) {
        existing.entries.push(entry);
      } else {
        groups.set(slug, {
          name: risk.name,
          slug,
          entries: [entry],
        });
      }
    }
  }

  return Array.from(groups.values()).sort((a, b) => a.name.localeCompare(b.name));
}
