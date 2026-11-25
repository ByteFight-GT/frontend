import ReactMarkdown, { type Components } from "react-markdown";

import { outlineRehypePlugins, outlineRemarkPlugins } from "@/utils/markdownOutline";
import { cn } from "@/utils/shadcn";

/**
 * Custom renderers for markdown elements.
 *
 * Images support optional flags via the url hash,
 * e.g. `![alt](/img.png#w=128#noborder)`:
 *  - `w=<px>`: max width in pixels
 *  - `noborder`: remove the default border
 */
const markdownComponents: Components = {
  code: ({ node: _node, className, children, ...props }) => {
    return (
      <code
        {...props}
        className={cn(
          "bg-accent px-0.5 text-[1em] border border-border font-mono text-[hsl(var(--gold-light))] before:content-none after:content-none",
          className,
        )}
      >
        {children}
      </code>
    );
  },
  img: ({ node: _node, src, alt, ...props }) => {
    const str = typeof src === "string" ? src : "";
    const [path, ...flags] = str.split("#");
    const widthFlag = flags.find((f) => /^w=\d+$/.test(f));
    const maxWidth = widthFlag ? Number(widthFlag.slice(2)) : undefined;
    const noBorder = flags.includes("noborder");
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        {...props}
        src={path}
        alt={alt ?? ""}
        className={noBorder ? undefined : "border border-border"}
        style={maxWidth ? { maxWidth: `${maxWidth}px` } : undefined}
      />
    );
  },
};

type RulesMarkdownProps = {
  children: string;
  className?: string;
};

/** Styled article rendering a competition's rules markdown (with outline-compatible headings). */
export function RulesMarkdown({ children, className }: RulesMarkdownProps) {
  return (
    <article
      className={cn(
        "font-family-normal prose prose-sm dark:prose-invert max-w-none min-w-0 flex-1",
        "[&_:is(h1,h2,h3,h4,h5,h6)]:scroll-mt-6",
        "prose-a:text-foreground prose-a:font-normal",
        "break-words",
        className,
      )}
    >
      <ReactMarkdown
        remarkPlugins={outlineRemarkPlugins}
        rehypePlugins={outlineRehypePlugins}
        components={markdownComponents}
      >
        {children}
      </ReactMarkdown>
    </article>
  );
}
