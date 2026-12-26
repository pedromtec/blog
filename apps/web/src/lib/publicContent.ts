import { getPost, listPostsByTag, listPublishedPosts } from "@blog/content";
import { notFound } from "@tanstack/react-router";

export function loadPublishedFeed() {
  return { posts: listPublishedPosts() };
}

export function loadPublishedPost(slug: string) {
  const post = getPost(slug);
  if (!post) {
    throw notFound();
  }

  return { post };
}

export function loadPublishedTag(tag: string) {
  const posts = listPostsByTag(tag);
  if (posts.length === 0) {
    throw notFound();
  }

  return { tag, posts };
}
