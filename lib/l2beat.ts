import { cache } from "react";

export type RiskWarning = {
  value: string;
  sentiment: string;
};

export type RiskItem = {
  name: string;
  value: string;
  sentiment: string;
  description: string;
  warning?: RiskWarning;
};

export type ProjectSummary = {
  id: string;
  name: string;
  slug: string;
  type?: string;
  category?: string;
  stage?: string;
  isArchived?: boolean;
  isUpcoming?: boolean;
  isUnderReview?: boolean;
  risks?: RiskItem[];
  tvs?: {
    breakdown?: {
      total?: number;
    };
    change7d?: number;
  };
};

export type ScalingSummary = {
  projects: Record<string, ProjectSummary>;
};

const SUMMARY_URL = "https://l2beat.com/api/scaling/summary?tab=rollups";

export const getScalingSummary = cache(async (): Promise<ScalingSummary> => {
  const response = await fetch(SUMMARY_URL, {
    next: { revalidate: 3600 },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch L2BEAT summary (${response.status})`);
  }

  return response.json();
});

export async function getProjects(): Promise<ProjectSummary[]> {
  const summary = await getScalingSummary();
  const projects = Object.values(summary.projects ?? {});

  return projects.sort((a, b) => {
    const aTotal = a.tvs?.breakdown?.total ?? 0;
    const bTotal = b.tvs?.breakdown?.total ?? 0;
    if (bTotal !== aTotal) return bTotal - aTotal;
    return a.name.localeCompare(b.name);
  });
}

export async function getProject(slug: string): Promise<ProjectSummary | undefined> {
  const summary = await getScalingSummary();
  return summary.projects?.[slug];
}

export async function getProjectSlugs(): Promise<string[]> {
  const summary = await getScalingSummary();
  return Object.keys(summary.projects ?? {});
}
