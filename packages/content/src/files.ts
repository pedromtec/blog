import { readdirSync, readFileSync } from "node:fs";
import { basename, extname, join } from "node:path";
import { createCatalog } from "./catalog.ts";
import { ContentError, parsePost } from "./parse.ts";
import type { ContentCatalog, Post } from "./types";

const MDX_EXTENSION = ".mdx";

export function defaultPostsDirectory(): string {
  return join(import.meta.dirname, "../../../content/posts");
}

export function loadPostsFromDirectory(directory: string): Post[] {
  let entries: string[];
  try {
    entries = readdirSync(directory);
  } catch (error) {
    throw new ContentError(`Cannot read posts directory "${directory}"`, undefined, {
      cause: error,
    });
  }

  const posts: Post[] = [];

  for (const entry of entries) {
    if (extname(entry) !== MDX_EXTENSION) {
      continue;
    }

    const slug = basename(entry, MDX_EXTENSION);
    const path = join(directory, entry);
    const source = readFileSync(path, "utf8");
    posts.push(parsePost(source, slug));
  }

  return posts;
}

export function loadCatalogFromDirectory(
  directory: string,
): ContentCatalog {
  return createCatalog(loadPostsFromDirectory(directory));
}
