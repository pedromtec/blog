import { z } from "zod";

export const postTypes = ["artigo", "video", "nota"] as const;

export const postTypeSchema = z.enum(postTypes);

export const slugSchema = z
  .string()
  .regex(
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
    "Must be a lowercase slug (letters, numbers, hyphens)",
  );

export const topicSlugs = [
  "frontend",
  "system-design",
  "ia",
  "computacao",
  "engenharia-de-software",
] as const;

export type TopicSlug = (typeof topicSlugs)[number];

export const topicLabels: Record<TopicSlug, string> = {
  frontend: "Frontend",
  "system-design": "Design de sistemas",
  ia: "Inteligência artificial",
  computacao: "Computação",
  "engenharia-de-software": "Engenharia de Software",
};

export const topicSlugSchema = z.enum(topicSlugs);

export function isTopicSlug(
  value: string | null | undefined,
): value is TopicSlug {
  return topicSlugs.some((topic) => topic === value);
}

export function isPlaceholderYouTubeId(id: string): boolean {
  return /^(.)\1{10}$/.test(id);
}

export const youtubeIdSchema = z
  .string()
  .regex(
    /^[A-Za-z0-9_-]{11}$/,
    "Must be an 11-character YouTube video id, not a URL or iframe",
  )
  .refine((id) => !isPlaceholderYouTubeId(id), {
    message: "Must be a real YouTube video id, not a placeholder",
  });

export const frontmatterSchema = z.object({
  title: z.string().trim().min(1),
  description: z.string().trim().min(1),
  date: z.iso.date(),
  type: postTypeSchema,
  tags: z.array(topicSlugSchema).default([]),
  series: slugSchema.optional(),
  youtube: youtubeIdSchema.optional(),
  draft: z.boolean().default(false),
});

export type Frontmatter = z.infer<typeof frontmatterSchema>;
export type PostType = z.infer<typeof postTypeSchema>;
