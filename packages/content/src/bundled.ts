import { loadPostsFromSources } from "./sources";

const postModules = import.meta.glob<string>(
  "../../../content/posts/*.mdx",
  { eager: true, query: "?raw", import: "default" },
);

export function loadBundledPosts() {
  return loadPostsFromSources(postModules);
}
