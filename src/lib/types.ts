/** A spectrum hue from the design system. Projects without one use brand purple. */
export type Hue = "mint" | "sky" | "sun" | "ember" | "pink";

export interface Project {
  name: string;
  description: string;
  stars: number;
  forks: number;
  language: string | null;
  topics: string[];
  url: string;
  homepage: string | null;
  isFeatured: boolean;
  /** Fill for the card's hexagon monogram. Defaults to brand purple. */
  hue?: Hue;
  /** All-time Hex.pm downloads, when the package is on Hex. */
  downloads?: number;
}

export interface OrgStats {
  totalStars: number;
  totalForks: number;
  projectCount: number;
  totalDownloads: number;
}

export interface DocumentedProject {
  slug: string;
  name: string;
  description: string;
  hexdocsUrl: string;
  githubUrl: string;
  hexUrl: string;
  /** Fill for the hexagon monogram on the docs index. Defaults to brand purple. */
  hue?: Hue;
  /** Main GitHub topic, shown as a tag on the docs overview page. */
  topic?: string;
}
