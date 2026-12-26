import { absoluteUrl } from "@blog/content";
import { siteDescription, siteName, siteUrl } from "./site";

export type PageHeadInput = {
  title: string;
  description?: string;
  path: string;
  type?: "website" | "article";
};

export function pageHead({
  title,
  description = siteDescription,
  path,
  type = "website",
}: PageHeadInput) {
  const url = absoluteUrl(siteUrl, path);
  const fullTitle = title === siteName ? siteName : `${title} · ${siteName}`;

  return {
    meta: [
      { title: fullTitle },
      { name: "description", content: description },
      { property: "og:title", content: fullTitle },
      { property: "og:description", content: description },
      { property: "og:type", content: type },
      { property: "og:url", content: url },
      { property: "og:locale", content: "pt_BR" },
      { property: "og:site_name", content: siteName },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}
