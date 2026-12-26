import { join } from "node:path";
import { loadPrerenderParams } from "@blog/content/prerender";
import { findPrerenderProblems } from "../src/lib/prerenderedHtml.ts";

const clientDir = join(import.meta.dirname, "../dist/client");
const pages = loadPrerenderParams();

const problems = findPrerenderProblems({
  clientDir,
  requiredPaths: ["/", "/about", ...pages.map((page) => page.path)],
  requiredAssets: ["rss.xml", "sitemap.xml"],
  forbiddenFileNameIncludes: ["rascunho-privado"],
  contains: [
    {
      path: "/",
      snippets: [
        "Pedro Soares",
        "Complexidade na prática",
        "Aula didática sobre Big O",
        'rel="canonical"',
        "https://pedrosoares.dev/",
        "application/rss+xml",
      ],
    },
    {
      path: "/about",
      snippets: ["Sobre", "https://pedrosoares.dev/about"],
    },
    {
      path: "/posts/complexidade-na-pratica",
      snippets: [
        "Complexidade na prática",
        "apontar o loop no código",
        "Nesta série",
        "Anterior: Aula didática sobre Big O",
        "og:type",
        "article",
        "https://pedrosoares.dev/posts/complexidade-na-pratica",
      ],
    },
    {
      path: "/posts/aula-big-o",
      snippets: [
        "Aula didática sobre Big O",
        "A notação Big O descreve",
        "O player não está disponível",
        "O texto do post vale sem o vídeo",
        "Nesta série",
        "Próximo: Complexidade na prática",
      ],
    },
    {
      path: "/posts/testes-de-mutacao",
      snippets: ["Observação", "Mutação não substitui o teste que você já escreveu"],
    },
    {
      path: "/tags/computacao",
      snippets: ["Computação", "Aula didática sobre Big O"],
    },
  ],
  forbidsText: [
    {
      path: "/",
      snippets: ["apontar o loop no código"],
    },
    {
      path: "/posts/testes-de-mutacao",
      snippets: ["Nesta série"],
    },
  ],
  assetContains: [
    {
      file: "rss.xml",
      snippets: [
        "Aula didática sobre Big O",
        "https://pedrosoares.dev/posts/aula-big-o",
        "Por que a notação existe e como ler um gráfico de crescimento.",
      ],
    },
    {
      file: "sitemap.xml",
      snippets: [
        "https://pedrosoares.dev/",
        "https://pedrosoares.dev/about",
        "https://pedrosoares.dev/posts/aula-big-o",
        "https://pedrosoares.dev/tags/computacao",
      ],
    },
  ],
  assetForbids: [
    {
      file: "rss.xml",
      snippets: ["rascunho-privado"],
    },
    {
      file: "sitemap.xml",
      snippets: ["rascunho-privado"],
    },
  ],
});

if (problems.length > 0) {
  console.error(problems.join("\n"));
  process.exitCode = 1;
} else {
  console.log(`Verified prerendered HTML for ${pages.length + 2} routes in ${clientDir}`);
}
