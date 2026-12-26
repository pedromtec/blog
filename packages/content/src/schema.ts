import { z } from "zod";

export const postTypes = ["artigo", "video", "nota"] as const;

export const postTypeSchema = z.enum(postTypes);

export const slugSchema = z
  .string()
  .regex(
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
    "Must be a lowercase slug (letters, numbers, hyphens)",
  );

export const youtubeIdSchema = z
  .string()
  .regex(
    /^[A-Za-z0-9_-]{11}$/,
    "Must be an 11-character YouTube video id, not a URL or iframe",
  );

export const frontmatterSchema = z
  .object({
    title: z.string().trim().min(1),
    description: z.string().trim().min(1),
    date: z.iso.date(),
    type: postTypeSchema,
    tags: z.array(slugSchema).default([]),
    series: slugSchema.optional(),
    youtube: youtubeIdSchema.optional(),
    draft: z.boolean().default(false),
  })
  .refine((data) => data.type !== "video" || data.youtube !== undefined, {
    message: 'A post with type "video" requires a youtube id',
    path: ["youtube"],
  });

export type Frontmatter = z.infer<typeof frontmatterSchema>;
export type PostType = z.infer<typeof postTypeSchema>;
