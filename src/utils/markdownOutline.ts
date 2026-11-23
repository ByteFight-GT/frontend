import type { Root } from "hast";
import { toString } from "hast-util-to-string";
import rehypeSlug from "rehype-slug";
import remarkBreaks from "remark-breaks";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { unified } from "unified";
import { visit } from "unist-util-visit";

export type OutlineHeading = {
  /** element id of the rendered heading (set by rehype-slug) */
  id: string;
  text: string;
  /** 1-6, from h1-h6 */
  depth: number;
};

/** Plugins for rendering markdown with ReactMarkdown so heading ids match `extractMarkdownOutline`. */
export const outlineRemarkPlugins = [remarkBreaks, remarkGfm];
export const outlineRehypePlugins = [rehypeSlug];

const outlineProcessor = unified()
  .use(remarkParse)
  .use(outlineRemarkPlugins)
  .use(remarkRehype)
  .use(outlineRehypePlugins);

/**
 * Lists the headings of a markdown document in order, with the same ids
 * that ReactMarkdown produces when given the plugins exported above
 * (it runs the same pipeline, so duplicate headings etc. slug identically).
 */
export function extractMarkdownOutline(markdown: string): OutlineHeading[] {
  const tree = outlineProcessor.runSync(outlineProcessor.parse(markdown)) as Root;
  const headings: OutlineHeading[] = [];

  visit(tree, "element", (node) => {
    const match = /^h([1-6])$/.exec(node.tagName);
    const id = node.properties?.id;
    if (!match || typeof id !== "string") {
      return;
    }

    const text = toString(node).trim();
    if (text) {
      headings.push({ id, text, depth: Number(match[1]) });
    }
  });

  return headings;
}
