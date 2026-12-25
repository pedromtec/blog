import { describe, expect, it } from "vitest";
import { packageName } from "./index";

describe("packageName", () => {
  it("identifies the design system package", () => {
    expect(packageName).toBe("@blog/ui");
  });
});
