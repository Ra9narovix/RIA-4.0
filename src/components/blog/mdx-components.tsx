import type { ReactNode } from "react";
import type { MDXComponents } from "mdx/types";

export const mdxComponents: MDXComponents = {
  h1: (props) => (
    <h1
      className="font-heading text-3xl md:text-4xl font-bold text-foreground mt-10 mb-4 first:mt-0"
      {...props}
    />
  ),
  h2: (props) => (
    <h2
      className="font-heading text-2xl md:text-3xl font-semibold text-foreground mt-10 mb-3 border-b border-border pb-2"
      {...props}
    />
  ),
  h3: (props) => (
    <h3
      className="font-heading text-xl font-semibold text-foreground mt-8 mb-2"
      {...props}
    />
  ),
  p: (props) => (
    <p
      className="font-sans text-foreground/90 leading-relaxed mb-4"
      {...props}
    />
  ),
  ul: (props) => (
    <ul
      className="list-disc pl-6 mb-4 space-y-2 font-sans text-foreground/90"
      {...props}
    />
  ),
  ol: (props) => (
    <ol
      className="list-decimal pl-6 mb-4 space-y-2 font-sans text-foreground/90"
      {...props}
    />
  ),
  li: (props) => <li className="leading-relaxed" {...props} />,
  a: (props) => (
    <a
      className="text-primary font-medium underline underline-offset-2 hover:text-primary-dark"
      {...props}
    />
  ),
  blockquote: (props) => (
    <blockquote
      className="border-l-4 border-primary pl-4 italic text-foreground/80 my-6"
      {...props}
    />
  ),
  code: (props) => {
    const { className, children, ...rest } = props as {
      className?: string;
      children?: ReactNode;
    };
    const inline = !className;
    if (inline) {
      return (
        <code
          className="rounded bg-surface px-1.5 py-0.5 text-sm font-mono text-secondary"
          {...rest}
        >
          {children}
        </code>
      );
    }
    return (
      <code className={className} {...rest}>
        {children}
      </code>
    );
  },
  pre: (props) => (
    <pre
      className="overflow-x-auto rounded-lg bg-secondary text-white p-4 text-sm font-mono mb-6"
      {...props}
    />
  ),
  hr: () => <hr className="my-10 border-border" />,
  table: (props) => (
    <div className="overflow-x-auto mb-6">
      <table
        className="w-full border-collapse text-sm font-sans border border-border rounded-lg"
        {...props}
      />
    </div>
  ),
  th: (props) => (
    <th
      className="border border-border bg-surface px-3 py-2 text-left font-heading font-semibold"
      {...props}
    />
  ),
  td: (props) => (
    <td className="border border-border px-3 py-2" {...props} />
  ),
};
