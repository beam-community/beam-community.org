// Adds the design system's Prose classes to rendered Markdown, which cannot carry classes
// itself: the paragraph right after the page's h1 becomes the lead, and inline code takes
// bc-inline-code. Code inside fences (pre > code) is left to Shiki.
function addClass(node, name) {
  const current = node.properties.className ?? [];
  const list = Array.isArray(current) ? current : String(current).split(/\s+/);
  if (!list.includes(name)) node.properties.className = [...list, name];
}

function visit(node, parent) {
  if (node.type === "element") {
    if (node.tagName === "code" && !(parent && parent.type === "element" && parent.tagName === "pre")) {
      addClass(node, "bc-inline-code");
    }
  }
  for (const child of node.children ?? []) visit(child, node);
}

export default function rehypeProse() {
  return (tree) => {
    visit(tree, null);

    const elements = tree.children.filter((n) => n.type === "element");
    const h1 = elements.findIndex((n) => n.tagName === "h1");
    const next = h1 >= 0 ? elements[h1 + 1] : undefined;
    if (next && next.tagName === "p") addClass(next, "bc-prose__lead");
  };
}
