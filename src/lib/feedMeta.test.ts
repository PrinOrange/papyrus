// Unit tests for the subscription website-URL helper used by the reader feed
// title (click) and the sidebar feed rows (double-click).

import { describe, it, expect } from "vitest";
import { feedSiteUrl } from "./feedUrl";

describe("feedSiteUrl", () => {
  it("prefers an absolute http(s) siteUrl", () => {
    expect(
      feedSiteUrl({
        siteUrl: "https://example.org/blog",
        feedUrl: "https://feeds.example.org/rss.xml",
      }),
    ).toBe("https://example.org/blog");
  });

  it("resolves a relative siteUrl against feedUrl", () => {
    expect(
      feedSiteUrl({
        siteUrl: "/blog",
        feedUrl: "https://example.org/feeds/rss.xml",
      }),
    ).toBe("https://example.org/blog");
  });

  it("falls back to the feedUrl origin for missing or unusable siteUrl", () => {
    expect(
      feedSiteUrl({
        siteUrl: null,
        feedUrl: "https://example.org/feeds/rss.xml",
      }),
    ).toBe("https://example.org/");
    expect(
      feedSiteUrl({
        siteUrl: "javascript:alert(1)",
        feedUrl: "https://example.org/feeds/rss.xml",
      }),
    ).toBe("https://example.org/");
    expect(
      feedSiteUrl({
        siteUrl: "not a url",
        feedUrl: "https://example.org/feeds/rss.xml",
      }),
    ).toBe("https://example.org/");
  });

  it("returns null when no http(s) URL is available", () => {
    expect(
      feedSiteUrl({ siteUrl: null, feedUrl: "imap://user@host/INBOX" }),
    ).toBeNull();
    expect(feedSiteUrl(undefined)).toBeNull();
  });
});
