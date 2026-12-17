import type { Project, OrgStats } from "./types";
import { FALLBACK_PROJECTS, FALLBACK_STATS, PROJECT_HUES } from "./constants";

const GITHUB_API = "https://api.github.com";
const HEX_API = "https://hex.pm/api";
const ORG = "beam-community";

const EXCLUDED_REPOS = new Set([
  "beam-community.org",
  "common-config",
  "actions-sync",
  "actions-pr-title",
]);

const FEATURED_COUNT = 6;

function githubHeaders(): Record<string, string> {
  const h: Record<string, string> = {
    Accept: "application/vnd.github.v3+json",
  };
  const token = import.meta.env.GITHUB_TOKEN;
  if (token) {
    h.Authorization = `Bearer ${token}`;
  }
  return h;
}

/** Projects with their hue from PROJECT_HUES and their Hex.pm download counts. */
export async function getProjects(): Promise<Project[]> {
  const projects = await fetchProjects();
  return withDownloads(projects.map((p) => ({ ...p, hue: PROJECT_HUES[p.name] ?? p.hue })));
}

async function fetchProjects(): Promise<Project[]> {
  try {
    const res = await fetch(
      `${GITHUB_API}/orgs/${ORG}/repos?per_page=100&sort=stars&direction=desc`,
      { headers: githubHeaders() },
    );
    if (!res.ok) throw new Error(`GitHub API: ${res.status}`);

    const repos = await res.json();

    const projects: Project[] = repos
      .filter(
        (r: Record<string, unknown>) =>
          !r.archived && !EXCLUDED_REPOS.has(r.name as string),
      )
      .map((r: Record<string, unknown>) => ({
        name: r.name as string,
        description: (r.description as string) || "",
        stars: r.stargazers_count as number,
        forks: r.forks_count as number,
        language: r.language as string | null,
        topics: (r.topics as string[]) || [],
        url: r.html_url as string,
        homepage: r.homepage as string | null,
        isFeatured: false,
      }));

    projects.sort((a, b) => b.stars - a.stars);
    projects.slice(0, FEATURED_COUNT).forEach((p) => (p.isFeatured = true));

    return projects;
  } catch (e) {
    console.warn("Failed to fetch projects from GitHub API, using fallback:", e);
    return FALLBACK_PROJECTS;
  }
}

async function withDownloads(projects: Project[]): Promise<Project[]> {
  const results = await Promise.allSettled(
    projects.map(async (p) => {
      const pkgName = p.name.replace(/-/g, "_");
      const res = await fetch(`${HEX_API}/packages/${pkgName}`);
      if (!res.ok) return undefined;
      const data = await res.json();
      return data?.downloads?.all as number | undefined;
    }),
  );
  return projects.map((p, i) => {
    const r = results[i];
    return r.status === "fulfilled" && r.value !== undefined ? { ...p, downloads: r.value } : p;
  });
}

function getTotalDownloads(projects: Project[]): number {
  const known = projects.filter((p) => p.downloads !== undefined);
  if (known.length === 0) return FALLBACK_STATS.totalDownloads;
  return known.reduce((sum, p) => sum + (p.downloads ?? 0), 0);
}

export async function getOrgStats(
  projects: Project[],
): Promise<OrgStats> {
  const totalStars = projects.reduce((sum, p) => sum + p.stars, 0);
  const totalForks = projects.reduce((sum, p) => sum + p.forks, 0);
  const totalDownloads = getTotalDownloads(projects);

  return {
    totalStars,
    totalForks,
    projectCount: projects.length,
    totalDownloads,
  };
}
