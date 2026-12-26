const ABSOLUTE_HREF = /^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i;

export function publicBase(base = import.meta.env.BASE_URL): string {
  if (base === "" || base === "/") {
    return "/";
  }

  const withLeading = base.startsWith("/") ? base : `/${base}`;
  return withLeading.endsWith("/") ? withLeading : `${withLeading}/`;
}

export function routerBasepath(base = import.meta.env.BASE_URL): string {
  const normalized = publicBase(base);
  return normalized === "/" ? "/" : normalized.slice(0, -1);
}

export function withBase(path: string, base = import.meta.env.BASE_URL): string {
  if (ABSOLUTE_HREF.test(path)) {
    return path;
  }

  const prefix = publicBase(base);
  if (path === "" || path === "/") {
    return prefix;
  }

  const suffix = path.startsWith("/") ? path : `/${path}`;
  return prefix === "/" ? suffix : `${prefix.slice(0, -1)}${suffix}`;
}

export function withoutBase(
  pathname: string,
  base = import.meta.env.BASE_URL,
): string {
  const prefix = routerBasepath(base);
  if (prefix === "/" || !pathname.startsWith(prefix)) {
    return pathname;
  }

  const rest = pathname.slice(prefix.length);
  return rest === "" ? "/" : rest;
}
