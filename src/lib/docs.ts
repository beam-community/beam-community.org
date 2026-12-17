import { getCollection, type CollectionEntry } from "astro:content";
import type { DocumentedProject } from "./types";

export type DocEntry = CollectionEntry<"docs">;

export const DOC_SECTIONS = [
  { key: "overview", label: "Overview" },
  { key: "guides", label: "Guides" },
  { key: "resources", label: "Resources" },
] as const;

/** A project's docs in sidebar order: by section, then by `order`. */
export async function getProjectDocs(project: DocumentedProject): Promise<DocEntry[]> {
  const docs = await getCollection("docs", (entry) => entry.data.project === project.slug);
  const sectionIndex = (e: DocEntry) => DOC_SECTIONS.findIndex((s) => s.key === e.data.section);
  return docs.sort((a, b) => sectionIndex(a) - sectionIndex(b) || a.data.order - b.data.order);
}

/** The route of a doc entry. The glob loader ids look like "ex_machina" or "ex_machina/getting-started". */
export function docPath(project: DocumentedProject, entry: DocEntry): string {
  const slug = entry.id.replace(`${project.slug}/`, "").replace(project.slug, "");
  if (!slug || slug === "index") return `/projects/${project.slug}`;
  return `/projects/${project.slug}/${slug}`;
}
