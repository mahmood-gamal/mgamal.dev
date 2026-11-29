// Types for importing .mdx files as modules (default component + `meta` export).
declare module "*.mdx" {
  import type { ComponentType } from "react";

  export const meta: {
    title: string;
    date: string;
    excerpt: string;
    tags?: string[];
  };

  const MDXComponent: ComponentType<Record<string, unknown>>;
  export default MDXComponent;
}
