import { isTopicSlug, topicLabels } from "./schema";

export function topicLabel(slug: string): string {
  if (isTopicSlug(slug)) {
    return topicLabels[slug];
  }

  return labelFromSlug(slug);
}

export function labelFromSlug(slug: string): string {
  const parts = slug.split("-").filter((part) => part.length > 0);
  const first = parts[0];
  if (first === undefined) {
    return slug;
  }

  return [first.charAt(0).toUpperCase() + first.slice(1), ...parts.slice(1)].join(
    " ",
  );
}
