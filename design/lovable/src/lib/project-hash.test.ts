import { describe, expect, it } from "vitest";
import { parseProjectHash } from "./project-hash";
import { PROJECTS } from "@/content/site-content";

const ids = PROJECTS.map((p) => p.id);

describe("project deep links", () => {
  it("opens a known project from #project=<id>", () => {
    expect(parseProjectHash("#project=runway", ids)).toBe("runway");
  });
  it("ignores unknown projects and other anchors", () => {
    expect(parseProjectHash("#project=nope", ids)).toBeNull();
    expect(parseProjectHash("#work", ids)).toBeNull();
  });
  it("keeps the live site's five project ids", () => {
    expect(ids).toEqual(["appraisals", "runway", "marketplace-operations", "supervisor", "data-collection"]);
  });
});
