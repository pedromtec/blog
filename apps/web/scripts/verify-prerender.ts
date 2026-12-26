import { join } from "node:path";
import { loadPrerenderParams } from "@blog/content/prerender";
import { findPrerenderProblems } from "../src/lib/prerenderedHtml.ts";

const clientDir = join(import.meta.dirname, "../dist/client");
const pages = loadPrerenderParams();

const problems = findPrerenderProblems({
  clientDir,
  requiredPaths: ["/", "/about", ...pages.map((page) => page.path)],
  forbiddenFileNameIncludes: ["rascunho-privado"],
  contains: [
    {
      path: "/",
      snippets: [
        "Pedro Soares",
        "Complexidade na prática",
        "Aula didática sobre Big O",
      ],
    },
    {
      path: "/about",
      snippets: ["Sobre"],
    },
    {
      path: "/posts/complexidade-na-pratica",
      snippets: ["Complexidade na prática", "apontar o loop no código"],
    },
    {
      path: "/posts/aula-big-o",
      snippets: [
        "Aula didática sobre Big O",
        "A notação Big O descreve",
        "youtube-nocookie.com/embed/xxxxxxxxxxx",
        "Player do YouTube",
      ],
    },
    {
      path: "/posts/testes-de-mutacao",
      snippets: ["Nota", "Mutação não substitui o teste que você já escreveu"],
    },
    {
      path: "/tags/algoritmos",
      snippets: ["algoritmos", "Aula didática sobre Big O"],
    },
  ],
  forbidsText: [
    {
      path: "/",
      snippets: ["apontar o loop no código"],
    },
  ],
});

if (problems.length > 0) {
  console.error(problems.join("\n"));
  process.exitCode = 1;
} else {
  console.log(`Verified prerendered HTML for ${pages.length + 2} routes in ${clientDir}`);
}
