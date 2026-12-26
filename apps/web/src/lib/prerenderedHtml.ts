import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

export type HtmlSnippetCheck = {
  path: string;
  snippets: readonly string[];
};

export type AssetSnippetCheck = {
  file: string;
  snippets: readonly string[];
};

export type PrerenderHtmlCheck = {
  clientDir: string;
  requiredPaths: readonly string[];
  requiredAssets?: readonly string[];
  forbiddenFileNameIncludes?: readonly string[];
  contains?: readonly HtmlSnippetCheck[];
  forbidsText?: readonly HtmlSnippetCheck[];
  assetContains?: readonly AssetSnippetCheck[];
  assetForbids?: readonly AssetSnippetCheck[];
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

  for (const asset of check.requiredAssets ?? []) {
    const filePath = join(check.clientDir, asset);
    if (!existsSync(filePath)) {
      problems.push(`Missing prerendered asset ${asset} (${filePath})`);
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

  for (const expectation of check.assetContains ?? []) {
    problems.push(...assetSnippetProblems(check.clientDir, expectation, true));
  }

  for (const expectation of check.assetForbids ?? []) {
    problems.push(...assetSnippetProblems(check.clientDir, expectation, false));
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

function assetSnippetProblems(
  clientDir: string,
  expectation: AssetSnippetCheck,
  shouldContain: boolean,
): string[] {
  const filePath = join(clientDir, expectation.file);
  if (!existsSync(filePath)) {
    return [];
  }

  const body = readFileSync(filePath, "utf8");
  const problems: string[] = [];

  for (const snippet of expectation.snippets) {
    const found = body.includes(snippet);
    if (shouldContain && !found) {
      problems.push(
        `Expected ${expectation.file} to contain ${JSON.stringify(snippet)}`,
      );
    }
    if (!shouldContain && found) {
      problems.push(
        `Expected ${expectation.file} not to contain ${JSON.stringify(snippet)}`,
      );
    }
  }

  return problems;
}
