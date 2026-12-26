import { join } from "node:path";
import { defaultPostsDirectory, loadPostsFromDirectory } from "./files.ts";

export const publishedPostsVirtualId = "virtual:blog-published-posts";
export const publishedMdxVirtualId = "virtual:blog-published-mdx";

const resolvedPostsId = `\0${publishedPostsVirtualId}`;
const resolvedMdxId = `\0${publishedMdxVirtualId}`;

export function blogContentPlugin() {
  return {
    name: "blog-published-posts",
    resolveId(id: string) {
      if (id === publishedPostsVirtualId) {
        return resolvedPostsId;
      }
      if (id === publishedMdxVirtualId) {
        return resolvedMdxId;
      }
    },
    load(id: string) {
      if (id === resolvedPostsId) {
        const posts = loadPostsFromDirectory(defaultPostsDirectory()).filter(
          (post) => !post.draft,
        );

        return `export const bundledPosts = ${JSON.stringify(posts)};`;
      }

      if (id !== resolvedMdxId) {
        return;
      }

      const directory = defaultPostsDirectory();
      const posts = loadPostsFromDirectory(directory).filter((post) => !post.draft);
      const imports = posts.map(
        (post, index) =>
          `import Content${index} from ${JSON.stringify(join(directory, `${post.slug}.mdx`))};`,
      );
      const entries = posts.map(
        (post, index) => `  ${JSON.stringify(post.slug)}: Content${index}`,
      );

      return `${imports.join("\n")}
export const publishedMdx = {
${entries.join(",\n")}
};
`;
    },
  };
}
