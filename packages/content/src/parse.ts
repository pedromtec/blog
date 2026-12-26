import { parse as parseYaml } from "yaml";
import { z } from "zod";
import { frontmatterSchema, slugSchema } from "./schema.ts";
import type { Post } from "./types";

const FRONTMATTER =
  /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n([\s\S]*))?$/;

export class ContentError extends Error {
  readonly slug?: string;

  constructor(message: string, slug?: string, options?: ErrorOptions) {
    super(message, options);
    this.name = "ContentError";
    this.slug = slug;
  }
}

function omitNullish(
  value: Record<string, unknown>,
): Record<string, unknown> {
  return Object.fromEntries(
    Object.entries(value).filter(([, entry]) => entry != null),
  );
}

export function parsePost(source: string, slug: string): Post {
  const slugResult = slugSchema.safeParse(slug);
  if (!slugResult.success) {
    throw new ContentError(
      `Invalid slug "${slug}": must be a lowercase slug`,
      slug,
    );
  }

  const match = FRONTMATTER.exec(source);
  if (!match) {
    throw new ContentError(
      `Post "${slug}" is missing YAML frontmatter delimited by ---`,
      slug,
    );
  }

  let raw: unknown;
  try {
    raw = parseYaml(match[1] ?? "");
  } catch (error) {
    throw new ContentError(
      `Post "${slug}" has invalid YAML frontmatter`,
      slug,
      { cause: error },
    );
  }

  if (raw == null || typeof raw !== "object" || Array.isArray(raw)) {
    throw new ContentError(
      `Post "${slug}" frontmatter must be a YAML object`,
      slug,
    );
  }

  const parsed = frontmatterSchema.safeParse(
    omitNullish(raw as Record<string, unknown>),
  );
  if (!parsed.success) {
    throw new ContentError(
      `Invalid frontmatter in "${slug}": ${z.prettifyError(parsed.error)}`,
      slug,
      { cause: parsed.error },
    );
  }

  const data = parsed.data;
  const post: Post = {
    slug,
    title: data.title,
    description: data.description,
    date: data.date,
    type: data.type,
    tags: data.tags,
    draft: data.draft,
    body: (match[2] ?? "").trim(),
  };

  if (data.series !== undefined) {
    post.series = data.series;
  }
  if (data.youtube !== undefined) {
    post.youtube = data.youtube;
  }

  return post;
}
