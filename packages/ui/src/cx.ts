export function cx(...parts: Array<string | undefined | false>): string {
  return parts.filter((part) => Boolean(part)).join(" ");
}
