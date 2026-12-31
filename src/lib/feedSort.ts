// Subscription list ordering for the sidebar.

import type { Feed } from "../types";

/** Order feeds for the subscription list: feeds with unread articles come
 *  first, most-unread at the top; feeds with nothing unread follow, sorted by
 *  title. Ties within the unread group fall back to the same name order. */
export function sortFeedsForSidebar(
  feeds: Feed[],
  collator: Intl.Collator,
): Feed[] {
  const byName = (a: Feed, b: Feed) => collator.compare(a.title, b.title);
  return [...feeds].sort((a, b) => {
    const aUnread = a.unreadCount > 0;
    const bUnread = b.unreadCount > 0;
    if (aUnread !== bUnread) return aUnread ? -1 : 1;
    if (aUnread) {
      const byCount = b.unreadCount - a.unreadCount;
      if (byCount !== 0) return byCount;
    }
    return byName(a, b);
  });
}
