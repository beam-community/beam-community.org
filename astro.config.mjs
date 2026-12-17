import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import icon from "astro-icon";
import mdx from "@astrojs/mdx";
import { beamCodeTheme, codeBlockTransformer } from "./src/markdown/code-theme.mjs";
import rehypeProse from "./src/markdown/rehype-prose.mjs";

export default defineConfig({
  site: "https://beam-community.org",
  integrations: [icon(), mdx()],
  markdown: {
    shikiConfig: {
      theme: beamCodeTheme,
      transformers: [codeBlockTransformer],
    },
    rehypePlugins: [rehypeProse],
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
