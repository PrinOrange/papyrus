// Unit tests for the sidebar subscription ordering: unread feeds first (by
// unread count, descending), then read feeds by name.

import { describe, it, expect } from "vitest";
import { sortFeedsForSidebar } from "./feedSort";
import type { Feed } from "../types";

const feed = (title: string, unreadCount: number): Feed =>
  ({ id: title.length, title, unreadCount }) as Feed;

const collator = new Intl.Collator("en", { sensitivity: "base", numeric: true });

describe("sortFeedsForSidebar", () => {
  it("puts unread feeds first, ordered by unread count descending", () => {
    const out = sortFeedsForSidebar(
      [feed("Alpha", 0), feed("Beta", 3), feed("Gamma", 12), feed("Delta", 5)],
      collator,
    );
    expect(out.map((f) => f.title)).toEqual(["Gamma", "Delta", "Beta", "Alpha"]);
  });

  it("sorts feeds with no unread articles by name", () => {
    const out = sortFeedsForSidebar(
      [feed("Zeta", 0), feed("alpha", 0), feed("Feed 10", 0), feed("Feed 2", 0)],
      collator,
    );
    expect(out.map((f) => f.title)).toEqual([
      "alpha",
      "Feed 2",
      "Feed 10",
      "Zeta",
    ]);
  });

  it("breaks unread-count ties by name", () => {
    const out = sortFeedsForSidebar(
      [feed("Zeta", 4), feed("Alpha", 4), feed("Beta", 9)],
      collator,
    );
    expect(out.map((f) => f.title)).toEqual(["Beta", "Alpha", "Zeta"]);
  });
});
