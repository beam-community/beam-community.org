// Shiki theme for Markdown code fences. Every color is a design token variable, so code
// renders like the design system's CodeBlock: night background in both themes, with the
// code-* token colors for Elixir syntax.
export const beamCodeTheme = {
  name: "beam-community",
  type: "dark",
  colors: {
    "editor.background": "var(--night)",
    "editor.foreground": "var(--on-night)",
  },
  tokenColors: [
    { settings: { foreground: "var(--on-night)" } },
    { scope: ["comment", "punctuation.definition.comment"], settings: { foreground: "var(--code-comment)" } },
    { scope: ["keyword", "storage", "storage.type", "storage.modifier"], settings: { foreground: "var(--code-keyword)" } },
    { scope: ["keyword.operator"], settings: { foreground: "var(--on-night)" } },
    {
      scope: [
        "constant.other.symbol",
        "constant.other.keywords",
        "constant.language",
        "support.type.property-name",
        "entity.other.attribute-name",
        "variable.parameter",
      ],
      settings: { foreground: "var(--code-atom)" },
    },
    { scope: ["string", "punctuation.definition.string", "string.regexp"], settings: { foreground: "var(--code-string)" } },
    { scope: ["constant.numeric"], settings: { foreground: "var(--code-number)" } },
    {
      scope: [
        "entity.name.type",
        "entity.name.class",
        "entity.name.namespace",
        "support.class",
        "variable.other.constant",
        "keyword.operator.pipe",
        "entity.name.tag",
      ],
      settings: { foreground: "var(--code-module)" },
    },
    { scope: ["punctuation.section.embedded", "source.elixir.embedded"], settings: { foreground: "var(--on-night)" } },
  ],
};

function h(tagName, properties, children = []) {
  return { type: "element", tagName, properties, children };
}

function text(value) {
  return { type: "text", value };
}

const LANGUAGE_NAMES = { plaintext: "text", txt: "text", sh: "bash", shell: "bash", ex: "elixir", exs: "elixir" };

// Wraps each highlighted fence in the CodeBlock markup: the bar with three decorative hexagons,
// an optional file name (```elixir title="mix.exs"), and the language on the right.
export const codeBlockTransformer = {
  name: "beam-community:code-block",
  root(root) {
    const lang = LANGUAGE_NAMES[this.options.lang] ?? this.options.lang ?? "text";
    const raw = this.options.meta?.__raw ?? "";
    const title = /title=(?:"([^"]*)"|'([^']*)')/.exec(raw);
    const bar = h("div", { className: ["bc-code__bar"] }, [
      h("span", { className: ["bc-code__dots"], ariaHidden: "true" }, [h("i", {}), h("i", {}), h("i", {})]),
      ...(title ? [text(title[1] ?? title[2])] : []),
      h("span", { className: ["bc-code__lang"] }, [text(lang)]),
    ]);
    return { ...root, children: [h("div", { className: ["bc-code"] }, [bar, ...root.children])] };
  },
};
