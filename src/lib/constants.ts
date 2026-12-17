import type { Project, OrgStats, DocumentedProject, Hue } from "./types";

export const NAV_LINKS = [
  { href: "/#about", label: "About" },
  { href: "/#projects", label: "Projects" },
  { href: "/projects", label: "Docs" },
  { href: "/#donate", label: "Donate a package" },
  { href: "/#get-involved", label: "Get involved" },
];

export const GITHUB_ORG_URL = "https://github.com/beam-community";
export const GITHUB_SPONSORS_URL = "https://github.com/sponsors/beam-community";
export const GITHUB_REPOS_URL = "https://github.com/orgs/beam-community/repositories";
export const SITE_REPO_URL = "https://github.com/beam-community/beam-community.org";
export const PROPOSE_PACKAGE_URL = "https://github.com/orgs/beam-community/discussions/new?category=ideas";
export const ADOPTING_GUIDE_URL = `${SITE_REPO_URL}/blob/main/ADOPTING.md`;

/**
 * Hexagon fill per project, keyed by repository name (as on GitHub). It matches the
 * project's main topic: mint for testing, sky for email and data, sun for protocols,
 * ember for Erlang-flavored or data formats, pink for payments and people. Projects not
 * listed use brand purple.
 */
export const PROJECT_HUES: Record<string, Hue> = {
  ex_machina: "mint",
  bamboo: "sky",
  "stripity-stripe": "pink",
  jsonapi: "sun",
  avro_ex: "ember",
  scrivener_headers: "pink",
};

export const ABOUT_FEATURES: { icon: string; hue: Hue; title: string; description: string }[] = [
  {
    icon: "lucide:package",
    hue: "sun",
    title: "Package stewardship",
    description:
      "We adopt and maintain critical open source packages that the ecosystem depends on.",
  },
  {
    icon: "lucide:users",
    hue: "pink",
    title: "Community maintenance",
    description:
      "A team of dedicated maintainers ensures libraries stay healthy and up to date.",
  },
  {
    icon: "lucide:trending-up",
    hue: "sky",
    title: "Ecosystem growth",
    description:
      "We help the Elixir and Erlang ecosystem thrive by filling gaps and nurturing new projects.",
  },
  {
    icon: "lucide:shield-check",
    hue: "mint",
    title: "Quality standards",
    description:
      "Projects follow consistent standards for testing, documentation, and release management.",
  },
];

export const INVOLVEMENT_CARDS = [
  {
    icon: "lucide:git-pull-request",
    title: "Contribute code",
    description: "Browse issues across our projects and submit pull requests.",
    linkText: "Find issues",
    linkUrl: GITHUB_REPOS_URL,
  },
  {
    icon: "lucide:heart-handshake",
    title: "Adopt a project",
    description:
      "Have an Elixir or Erlang package the community depends on? We can help maintain it long-term.",
    linkText: "Get in touch",
    linkUrl: PROPOSE_PACKAGE_URL,
  },
  {
    icon: "lucide:star",
    title: "Spread the word",
    description:
      "Star our projects, share them with your team, and help us grow the BEAM community.",
    linkText: "Visit GitHub",
    linkUrl: "https://github.com/beam-community",
  },
];

// The "Donate a package" steps on the home page. The full process is in ADOPTING.md.
export const DONATION_STEPS: { hue: Hue; title: string; description: string }[] = [
  {
    hue: "sun",
    title: "Propose it",
    description:
      "Start a discussion and tell us about the package: who uses it, what it needs, and who will maintain it. Let us know if the current owner has agreed to transfer it.",
  },
  {
    hue: "sky",
    title: "We review it",
    description:
      "Maintainers check that someone will look after the package and that its owner will transfer the repository and the Hex package. A small team runs BEAM Community, so a package without a maintainer is usually a no.",
  },
  {
    hue: "mint",
    title: "We adopt it",
    description:
      "The owner transfers the repository to the beam-community org and the Hex package to beam_community. It then gets our CI, release process and standards for testing and documentation.",
  },
];

export const FOOTER_LINKS = [
  { label: "GitHub", url: "https://github.com/beam-community" },
  { label: "Sponsor", url: "https://github.com/sponsors/beam-community" },
  { label: "Hex.pm", url: "https://hex.pm/orgs/beam_community" },
  { label: "Elixir Forum", url: "https://elixirforum.com" },
  { label: "Erlang Ecosystem Foundation", url: "https://erlef.org" },
];

export const FALLBACK_PROJECTS: Project[] = [
  {
    name: "ex_machina",
    description: "Create test data for Elixir applications",
    stars: 2041,
    forks: 146,
    language: "Elixir",
    topics: ["elixir", "testing"],
    url: "https://github.com/beam-community/ex_machina",
    homepage: "https://hex.pm/orgs/beam_community/packages/ex_machina",
    isFeatured: true,
  },
  {
    name: "bamboo",
    description:
      "Testable, composable, and adapter based Elixir email library for devs that love piping",
    stars: 1951,
    forks: 344,
    language: "Elixir",
    topics: ["elixir", "email"],
    url: "https://github.com/beam-community/bamboo",
    homepage: "https://hex.pm/orgs/beam_community/packages/bamboo",
    isFeatured: true,
  },
  {
    name: "elixir-companies",
    description: "A list of companies currently using Elixir in production",
    stars: 1663,
    forks: 367,
    language: "Elixir",
    topics: ["elixir"],
    url: "https://github.com/beam-community/elixir-companies",
    homepage: null,
    isFeatured: true,
  },
  {
    name: "stripity-stripe",
    description: "An Elixir Library for Stripe",
    stars: 990,
    forks: 340,
    language: "Elixir",
    topics: ["elixir", "stripe"],
    url: "https://github.com/beam-community/stripity-stripe",
    homepage: "https://hex.pm/orgs/beam_community/packages/stripity_stripe",
    isFeatured: true,
  },
  {
    name: "jsonapi",
    description: "JSON:API Serializer and Query Handler for Elixir",
    stars: 504,
    forks: 158,
    language: "Elixir",
    topics: ["elixir", "json-api"],
    url: "https://github.com/beam-community/jsonapi",
    homepage: "https://hex.pm/orgs/beam_community/packages/jsonapi",
    isFeatured: true,
  },
  {
    name: "avro_ex",
    description: "An Avro Library that emphasizes testability and ease of use",
    stars: 61,
    forks: 25,
    language: "Elixir",
    topics: ["elixir", "avro"],
    url: "https://github.com/beam-community/avro_ex",
    homepage: "https://hex.pm/orgs/beam_community/packages/avro_ex",
    isFeatured: true,
  },
  {
    name: "ueberauth",
    description:
      "An Elixir Authentication System for Plug-based Web Applications",
    stars: 51,
    forks: 7,
    language: "Elixir",
    topics: ["elixir", "authentication"],
    url: "https://github.com/beam-community/ueberauth",
    homepage: "https://hex.pm/orgs/beam_community/packages/ueberauth",
    isFeatured: false,
  },
  {
    name: "elixirschool",
    description:
      "The premier destination for people looking to learn and master the Elixir programming language",
    stars: 16,
    forks: 4,
    language: "Elixir",
    topics: ["elixir", "education"],
    url: "https://github.com/beam-community/elixirschool",
    homepage: "https://elixirschool.com",
    isFeatured: false,
  },
];

export const FALLBACK_STATS: OrgStats = {
  totalStars: 7900,
  totalForks: 1400,
  projectCount: 15,
  totalDownloads: 50_000_000,
};

export const DOCUMENTED_PROJECTS: DocumentedProject[] = [
  {
    slug: "ex_machina",
    name: "ExMachina",
    description: "Create test data for Elixir applications",
    hexdocsUrl: "https://hexdocs.pm/ex_machina",
    githubUrl: "https://github.com/beam-community/ex_machina",
    hexUrl: "https://hex.pm/packages/ex_machina",
    hue: PROJECT_HUES.ex_machina,
    topic: "testing",
  },
  {
    slug: "bamboo",
    name: "Bamboo",
    description:
      "Testable, composable, and adapter-based Elixir email library",
    hexdocsUrl: "https://hexdocs.pm/bamboo",
    githubUrl: "https://github.com/beam-community/bamboo",
    hexUrl: "https://hex.pm/packages/bamboo",
    hue: PROJECT_HUES.bamboo,
    topic: "email",
  },
  {
    slug: "jsonapi",
    name: "JSONAPI",
    description: "JSON:API Serializer and Query Handler for Elixir",
    hexdocsUrl: "https://hexdocs.pm/jsonapi",
    githubUrl: "https://github.com/beam-community/jsonapi",
    hexUrl: "https://hex.pm/packages/jsonapi",
    hue: PROJECT_HUES.jsonapi,
    topic: "json-api",
  },
  {
    slug: "scrivener_headers",
    name: "Scrivener Headers",
    description: "Scrivener pagination with HTTP headers and web linking",
    hexdocsUrl: "https://hexdocs.pm/scrivener_headers",
    githubUrl: "https://github.com/beam-community/scrivener_headers",
    hexUrl: "https://hex.pm/packages/scrivener_headers",
    hue: PROJECT_HUES.scrivener_headers,
  },
];

export const DOCUMENTED_PROJECT_SLUGS = new Set(
  DOCUMENTED_PROJECTS.map((p) => p.slug),
);
