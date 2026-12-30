// Subscription website-URL resolution, shared by the reader feed title
// (single click) and the sidebar feed rows (double click). Kept free of i18n /
// DOM imports so it is directly unit-testable in node.

import type { Feed } from "./../types";

function parseHttpUrl(raw: string | null | undefined, base?: string): URL | null {
  if (!raw) return null;
  try {
    const u = base ? new URL(raw, base) : new URL(raw);
    return u.protocol === "http:" || u.protocol === "https:" ? u : null;
  } catch {
    return null;
  }
}

/** The feed's website URL: its declared `siteUrl`, falling back to the origin
 *  (domain) of `feedUrl`. Only absolute http(s) URLs are returned. A relative
 *  or malformed `siteUrl` (common in real feeds) resolves against `feedUrl`
 *  and otherwise falls back to the feed URL's domain instead of giving up. */
export function feedSiteUrl(
  feed: Pick<Feed, "siteUrl" | "feedUrl"> | undefined,
): string | null {
  if (!feed) return null;
  const feedUrl = parseHttpUrl(feed.feedUrl);
  const rawSite = feed.siteUrl?.trim();
  let site = parseHttpUrl(rawSite);
  // A path-relative siteUrl ("/", "/blog") is common in feeds; resolve it
  // against the feed URL. Anything else unparseable falls back to the origin.
  if (
    !site &&
    rawSite &&
    feedUrl &&
    (rawSite.startsWith("/") || rawSite.startsWith("./") || rawSite.startsWith("../"))
  ) {
    site = parseHttpUrl(rawSite, feedUrl.toString());
  }
  if (site) return site.toString();
  return feedUrl ? `${feedUrl.origin}/` : null;
}
