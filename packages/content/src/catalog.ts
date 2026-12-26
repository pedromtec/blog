import { ContentError } from "./parse.ts";
import { topicSlugs } from "./schema.ts";
import type { ContentCatalog, Post, PostSummary, SeriesNavigation } from "./types";

function toSummary(post: Post): PostSummary {
  return {
    slug: post.slug,
    title: post.title,
    description: post.description,
    date: post.date,
    type: post.type,
    tags: post.tags,
    series: post.series,
    youtube: post.youtube,
    draft: post.draft,
  };
}

function compareNewestFirst(a: Post, b: Post): number {
  const byDate = b.date.localeCompare(a.date);
  if (byDate !== 0) {
    return byDate;
  }
  return a.slug.localeCompare(b.slug);
}

function compareOldestFirst(a: Post, b: Post): number {
  const byDate = a.date.localeCompare(b.date);
  if (byDate !== 0) {
    return byDate;
  }
  return a.slug.localeCompare(b.slug);
}

function neighbor(post: Post): { slug: string; title: string } {
  return { slug: post.slug, title: post.title };
}

export function createCatalog(posts: readonly Post[]): ContentCatalog {
  const bySlug = new Map<string, Post>();

  for (const post of posts) {
    if (bySlug.has(post.slug)) {
      throw new ContentError(`Duplicate slug "${post.slug}"`, post.slug);
    }
    bySlug.set(post.slug, post);
  }

  const published = (): Post[] =>
    [...bySlug.values()]
      .filter((post) => !post.draft)
      .toSorted(compareNewestFirst);

  return {
    listPublishedPosts: () => published().map(toSummary),

    getPost: (slug) => {
      const post = bySlug.get(slug);
      if (!post || post.draft) {
        return undefined;
      }
      return post;
    },

    listPostsByTag: (tag) =>
      published()
        .filter((post) => post.tags.some((topic) => topic === tag))
        .map(toSummary),

    listPublishedTags: () =>
      topicSlugs.filter((topic) =>
        published().some((post) => post.tags.includes(topic)),
      ),

    getSeriesNavigation: (slug) => {
      const post = bySlug.get(slug);
      if (!post || post.draft || post.series === undefined) {
        return undefined;
      }

      const seriesPosts = [...bySlug.values()]
        .filter(
          (candidate) =>
            !candidate.draft && candidate.series === post.series,
        )
        .toSorted(compareOldestFirst);

      const index = seriesPosts.findIndex(
        (candidate) => candidate.slug === slug,
      );
      const previousPost = index > 0 ? seriesPosts[index - 1] : undefined;
      const nextPost =
        index >= 0 && index < seriesPosts.length - 1
          ? seriesPosts[index + 1]
          : undefined;

      const navigation: SeriesNavigation = {
        series: post.series,
        posts: seriesPosts.map((entry) => ({
          slug: entry.slug,
          title: entry.title,
          date: entry.date,
        })),
        previous: previousPost ? neighbor(previousPost) : null,
        next: nextPost ? neighbor(nextPost) : null,
      };

      return navigation;
    },
  };
}
