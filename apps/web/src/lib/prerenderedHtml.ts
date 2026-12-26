import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

export type HtmlSnippetCheck = {
  path: string;
  snippets: readonly string[];
};

export type PrerenderHtmlCheck = {
  clientDir: string;
  requiredPaths: readonly string[];
  forbiddenFileNameIncludes?: readonly string[];
  contains?: readonly HtmlSnippetCheck[];
  forbidsText?: readonly HtmlSnippetCheck[];
};

export function clientHtmlPath(clientDir: string, routePath: string): string {
  if (routePath === "/") {
    return join(clientDir, "index.html");
  }

  return join(clientDir, routePath.replace(/^\//, ""), "index.html");
}

export function findPrerenderProblems(check: PrerenderHtmlCheck): string[] {
  const problems: string[] = [];

  if (!existsSync(check.clientDir)) {
    return [`Missing prerender output directory ${check.clientDir}`];
  }

  for (const routePath of check.requiredPaths) {
    const filePath = clientHtmlPath(check.clientDir, routePath);
    if (!existsSync(filePath)) {
      problems.push(`Missing prerendered HTML for ${routePath} (${filePath})`);
    }
  }

  for (const fragment of check.forbiddenFileNameIncludes ?? []) {
    for (const relativePath of readdirSync(check.clientDir, {
      recursive: true,
      encoding: "utf8",
    })) {
      if (String(relativePath).includes(fragment)) {
        problems.push(`Draft or forbidden path was prerendered: ${relativePath}`);
      }
    }
  }

  for (const expectation of check.contains ?? []) {
    problems.push(...snippetProblems(check.clientDir, expectation, true));
  }

  for (const expectation of check.forbidsText ?? []) {
    problems.push(...snippetProblems(check.clientDir, expectation, false));
  }

  return problems;
}

function snippetProblems(
  clientDir: string,
  expectation: HtmlSnippetCheck,
  shouldContain: boolean,
): string[] {
  const filePath = clientHtmlPath(clientDir, expectation.path);
  if (!existsSync(filePath)) {
    return [];
  }

  const html = readFileSync(filePath, "utf8");
  const problems: string[] = [];

  for (const snippet of expectation.snippets) {
    const found = html.includes(snippet);
    if (shouldContain && !found) {
      problems.push(`Expected ${expectation.path} to contain ${JSON.stringify(snippet)}`);
    }
    if (!shouldContain && found) {
      problems.push(`Expected ${expectation.path} not to contain ${JSON.stringify(snippet)}`);
    }
  }

  return problems;
}
