import { createCatalog } from "./catalog";
import { loadBundledPosts } from "./bundled";
import type { ContentCatalog } from "./types";

export { createCatalog } from "./catalog";
export { loadBundledPosts } from "./bundled";
export { loadPostsFromSources } from "./sources";
export { ContentError, parsePost } from "./parse";
export {
  absoluteUrl,
  contentSitemapEntries,
  rssXml,
  sitemapXml,
} from "./feeds";
export type { FeedSite, SitemapEntry } from "./feeds";
export { labelFromSlug, topicLabel } from "./label";
export {
  frontmatterSchema,
  isPlaceholderYouTubeId,
  isTopicSlug,
  postTypeSchema,
  postTypes,
  topicLabels,
  topicSlugSchema,
  topicSlugs,
} from "./schema";
export type { PostType, TopicSlug } from "./schema";
export type {
  ContentCatalog,
  Post,
  PostSummary,
  SeriesNavigation,
  SeriesNeighbor,
} from "./types";

let cachedPosts: ReturnType<typeof loadBundledPosts> | undefined;
let defaultCatalog: ContentCatalog | undefined;

function catalog(): ContentCatalog {
  const posts = loadBundledPosts();
  if (defaultCatalog === undefined || posts !== cachedPosts) {
    cachedPosts = posts;
    defaultCatalog = createCatalog(posts);
  }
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

export function listPublishedTags() {
  return catalog().listPublishedTags();
}

export function getSeriesNavigation(slug: string) {
  return catalog().getSeriesNavigation(slug);
}

export const packageName = "@blog/content";
