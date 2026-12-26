import {
  getPost,
  getSeriesNavigation,
  isTopicSlug,
  listPostsByTag,
  listPublishedPosts,
  listPublishedTags,
  topicSlugs,
} from "@blog/content";
import { notFound } from "@tanstack/react-router";

function tagsForFilter(current?: string) {
  const published = listPublishedTags();
  if (current === undefined || published.includes(current)) {
    return published;
  }

  return topicSlugs.filter(
    (topic) => published.includes(topic) || topic === current,
  );
}

export function loadPublishedFeed() {
  return { posts: listPublishedPosts(), tags: listPublishedTags() };
}

export function loadPublishedPost(slug: string) {
  const post = getPost(slug);
  if (!post) {
    throw notFound();
  }

  return { post, series: getSeriesNavigation(slug) };
}

export function loadPublishedTag(tag: string) {
  if (!isTopicSlug(tag)) {
    throw notFound();
  }

  return { tag, posts: listPostsByTag(tag), tags: tagsForFilter(tag) };
}
