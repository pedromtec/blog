import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { clientHtmlPath, findPrerenderProblems } from "./prerenderedHtml";

const temps: string[] = [];

function tempClientDir(): string {
  const directory = mkdtempSync(join(tmpdir(), "prerender-html-"));
  temps.push(directory);
  return directory;
}

function writePage(clientDir: string, routePath: string, html: string): void {
  const filePath = clientHtmlPath(clientDir, routePath);
  mkdirSync(dirname(filePath), { recursive: true });
  writeFileSync(filePath, html);
}

describe("findPrerenderProblems", () => {
  afterEach(() => {
    for (const directory of temps.splice(0)) {
      rmSync(directory, { recursive: true, force: true });
    }
  });

  it("reports a missing output directory", () => {
    expect(
      findPrerenderProblems({
        clientDir: join(tempClientDir(), "missing"),
        requiredPaths: ["/"],
      }),
    ).toEqual([
      expect.stringMatching(/Missing prerender output directory/),
    ]);
  });

  it("accepts prerendered pages with the expected text", () => {
    const clientDir = tempClientDir();
    writePage(clientDir, "/", "<h1>Pedro Soares</h1>");
    writePage(
      clientDir,
      "/posts/complexidade-na-pratica",
      "<h1>Complexidade na prática</h1><p>apontar o loop no código</p>",
    );

    writeFileSync(join(clientDir, "rss.xml"), "<rss>aula-big-o</rss>");

    expect(
      findPrerenderProblems({
        clientDir,
        requiredPaths: ["/", "/posts/complexidade-na-pratica"],
        requiredAssets: ["rss.xml"],
        forbiddenFileNameIncludes: ["rascunho-privado"],
        contains: [
          { path: "/", snippets: ["Pedro Soares"] },
          {
            path: "/posts/complexidade-na-pratica",
            snippets: ["apontar o loop no código"],
          },
        ],
        forbidsText: [{ path: "/", snippets: ["apontar o loop no código"] }],
        assetContains: [{ file: "rss.xml", snippets: ["aula-big-o"] }],
        assetForbids: [{ file: "rss.xml", snippets: ["rascunho-privado"] }],
      }),
    ).toEqual([]);
  });

  it("reports missing pages, draft files, and text mismatches", () => {
    const clientDir = tempClientDir();
    writePage(clientDir, "/", "<h1>Home</h1><p>apontar o loop no código</p>");
    writePage(
      clientDir,
      "/posts/rascunho-privado",
      "<p>Arquivo de exemplo para o módulo de conteúdo.</p>",
    );

    expect(
      findPrerenderProblems({
        clientDir,
        requiredPaths: ["/", "/posts/complexidade-na-pratica"],
        forbiddenFileNameIncludes: ["rascunho-privado"],
        contains: [
          {
            path: "/",
            snippets: ["Pedro Soares"],
          },
        ],
        forbidsText: [{ path: "/", snippets: ["apontar o loop no código"] }],
      }),
    ).toEqual(
      expect.arrayContaining([
        expect.stringMatching(/Missing prerendered HTML for \/posts\/complexidade-na-pratica/),
        expect.stringMatching(/Draft or forbidden path was prerendered/),
        expect.stringMatching(/Expected \/ to contain "Pedro Soares"/),
        expect.stringMatching(/Expected \/ not to contain "apontar o loop no código"/),
      ]),
    );
  });
});
