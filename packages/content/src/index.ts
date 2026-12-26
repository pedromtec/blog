import {
  defaultPostsDirectory,
  loadCatalogFromDirectory,
} from "./files";
import type { ContentCatalog } from "./types";

export { createCatalog } from "./catalog";
export {
  defaultPostsDirectory,
  loadCatalogFromDirectory,
  loadPostsFromDirectory,
} from "./files";
export { ContentError, parsePost } from "./parse";
export { frontmatterSchema, postTypeSchema, postTypes } from "./schema";
export type { PostType } from "./schema";
export type {
  ContentCatalog,
  Post,
  SeriesNavigation,
  SeriesNeighbor,
} from "./types";

let defaultCatalog: ContentCatalog | undefined;

function catalog(): ContentCatalog {
  defaultCatalog ??= loadCatalogFromDirectory(defaultPostsDirectory());
  return defaultCatalog;
}

export function listPublishedPosts() {
  return catalog().listPublishedPosts();
}

export function getPost(slug: string) {
  return catalog().getPost(slug);
}

export function listPostsByTag(tag: string) {
  return catalog().listPostsByTag(tag);
}

export function getSeriesNavigation(slug: string) {
  return catalog().getSeriesNavigation(slug);
}

export const packageName = "@blog/content";
