import { describe, expect, it } from "vitest";
import { cx } from "./cx";

describe("cx", () => {
  it("joins truthy class names with a space", () => {
    expect(cx("block", undefined, "copy", false, "pre")).toBe("block copy pre");
  });

  it("returns an empty string when nothing is truthy", () => {
    expect(cx(undefined, false)).toBe("");
  });
});
