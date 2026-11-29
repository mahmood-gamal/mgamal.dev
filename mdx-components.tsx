import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import type { AnchorHTMLAttributes } from "react";

// Required by @next/mdx with the App Router. Styling comes from the
// `.prose prose-site` wrapper around rendered posts; this adds smart links.
const components: MDXComponents = {
  a: ({ href = "", ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) => {
    const isInternal = href.startsWith("/") || href.startsWith("#");
    if (isInternal) {
      return <Link href={href} {...props} />;
    }
    return (
      <a href={href} target="_blank" rel="noreferrer noopener" {...props} />
    );
  },
};

export function useMDXComponents(): MDXComponents {
  return components;
}
