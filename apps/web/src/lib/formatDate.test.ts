import { describe, expect, it } from "vitest";
import { formatDate } from "./formatDate";

describe("formatDate", () => {
  it("formats an ISO calendar date in pt-BR without shifting the day", () => {
    expect(formatDate("2026-12-21")).toBe("21 de dezembro de 2026");
  });
});
