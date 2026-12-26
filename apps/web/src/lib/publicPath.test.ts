import { describe, expect, it } from "vitest";
import {
  publicBase,
  routerBasepath,
  withBase,
  withoutBase,
} from "./publicPath";

describe("publicBase", () => {
  it("keeps the site root as a single slash", () => {
    expect(publicBase("/")).toBe("/");
    expect(publicBase("")).toBe("/");
  });

  it("normalizes a project path with a trailing slash", () => {
    expect(publicBase("/blog")).toBe("/blog/");
    expect(publicBase("/blog/")).toBe("/blog/");
    expect(publicBase("blog")).toBe("/blog/");
  });
});

describe("routerBasepath", () => {
  it("drops the trailing slash except at the site root", () => {
    expect(routerBasepath("/")).toBe("/");
    expect(routerBasepath("/blog/")).toBe("/blog");
  });
});

describe("withBase", () => {
  it("leaves root-relative paths unchanged at the site root", () => {
    expect(withBase("/", "/")).toBe("/");
    expect(withBase("/about", "/")).toBe("/about");
    expect(withBase("/posts/aula-big-o", "/")).toBe("/posts/aula-big-o");
  });

  it("prefixes internal paths for a project Pages site", () => {
    expect(withBase("/", "/blog/")).toBe("/blog/");
    expect(withBase("/about", "/blog/")).toBe("/blog/about");
    expect(withBase("/rss.xml", "/blog")).toBe("/blog/rss.xml");
  });

  it("leaves external, protocol, and hash links alone", () => {
    expect(withBase("https://pedrosoares.dev/about", "/blog/")).toBe(
      "https://pedrosoares.dev/about",
    );
    expect(withBase("mailto:oi@example.com", "/blog/")).toBe(
      "mailto:oi@example.com",
    );
    expect(withBase("#conteudo", "/blog/")).toBe("#conteudo");
  });
});

describe("withoutBase", () => {
  it("strips the project prefix from a Pages pathname", () => {
    expect(withoutBase("/blog/", "/blog/")).toBe("/");
    expect(withoutBase("/blog/about", "/blog/")).toBe("/about");
    expect(withoutBase("/about", "/")).toBe("/about");
  });
});
