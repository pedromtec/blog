import { parsePost } from "./parse";
import type { Post } from "./types";

function slugFromPath(path: string): string {
  const fileName = path.split(/[/\\]/).at(-1) ?? path;
  return fileName.replace(/\.mdx$/i, "");
}

export function loadPostsFromSources(
  sources: Record<string, string>,
): Post[] {
  return Object.entries(sources).map(([path, source]) =>
    parsePost(source, slugFromPath(path)),
  );
}
