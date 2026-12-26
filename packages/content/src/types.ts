import type { PostType } from "./schema";

export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string;
  type: PostType;
  tags: string[];
  series?: string;
  youtube?: string;
  draft: boolean;
  body: string;
};

export type PostSummary = Omit<Post, "body">;

export type SeriesNeighbor = {
  slug: string;
  title: string;
};

export type SeriesNavigation = {
  series: string;
  posts: Array<SeriesNeighbor & { date: string }>;
  previous: SeriesNeighbor | null;
  next: SeriesNeighbor | null;
};

export type ContentCatalog = {
  listPublishedPosts: () => PostSummary[];
  getPost: (slug: string) => Post | undefined;
  listPostsByTag: (tag: string) => PostSummary[];
  getSeriesNavigation: (slug: string) => SeriesNavigation | undefined;
};
