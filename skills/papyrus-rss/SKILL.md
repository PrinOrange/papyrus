---
name: papyrus-rss
description: >-
  Read, search and triage the user's Papyrus RSS subscriptions from the shell via
  the `papyrus` CLI. Use when the user wants to catch up on their feeds, find or
  summarize articles they've subscribed to, check what's unread, star/save
  articles, subscribe to a new feed, or pull new posts. Triggers on: "what's in
  my feeds", "any unread RSS", "summarize this feed", "search my subscriptions
  for X", "mark these read", "subscribe to <url>", "refresh my feeds".
---

# Papyrus RSS CLI

`papyrus` is a token-efficient, agent-facing CLI over the user's local Papyrus RSS
database. It emits [TOON](https://toonformat.dev) on stdout (≈40% cheaper than
JSON, via the official `toon-format` encoder), keeps diagnostics on stderr, and
returns structured errors with exit codes (0 success/no-op, 1 runtime, 2 usage). Reads are token-minimal by default;
long article bodies are truncated with a `--full` escape hatch.

Run `papyrus` with no arguments first — it prints the unread dashboard plus the
most useful next commands, so you can orient without reading a manual.

## Core flow

```sh
papyrus                        # home: unread/starred counts + recent unread + next steps
papyrus feeds                  # subscriptions grouped by folder, with unread counts
papyrus list --feed <id>       # articles in a feed (defaults to unread; --all for read too)
papyrus list --starred         # smart views: --starred / --later / --tag <id> / --folder <id>
papyrus list --fields author,url   # add columns: author,url,snippet,type,feed_id,published
papyrus read <id> [<id>...]    # plain-text body, truncated; pass several ids to batch
papyrus read --feed <id> --unread --limit 5   # read a feed's latest unread in one call
papyrus read <id> --full       # the complete body when truncation hid something
papyrus search "<query>"       # FTS5 full-text search across every article
```

## Triage & subscriptions

```sh
papyrus mark read <id> [<id>...]      # state: read|unread|star|unstar|later|unlater (idempotent)
papyrus mark-all --feed <id>          # mark a whole view read
papyrus subscribe <url>               # auto-discovers the feed, inserts it, fetches it
papyrus refresh [--feed <id>]         # fetch new articles over the network (RSS + newsletters)
papyrus extract <id>                  # fetch & store the cleaned full text of an article
```

## Management (mirrors the desktop app)

```sh
papyrus tags | papyrus tag add <tag_id> <article_id> | papyrus tag create "<name>"
papyrus folders | papyrus folder create "<name>" | papyrus feed move <id> --folder <id>
papyrus rules | papyrus rule create "<name>" "<keywords>" --action star
papyrus highlights [--article <id>] | papyrus highlight create <article_id> "<quote>"
papyrus newsletters | papyrus newsletter add --title .. --host .. --user .. --password ..
papyrus opml import <file> | papyrus opml export
papyrus settings get <key> | papyrus settings set <key> <value>
papyrus stats
```

## Sync

```sh
papyrus sync status | papyrus sync run   # reconcile read/starred + subscriptions with FreshRSS/Miniflux
```

There are no summarize/ask/digest/translate commands: you are the language
model, so read the text with `papyrus read <id>` (or gather candidates with
`papyrus search`) and summarize, answer or translate it yourself — no second AI
provider is involved.

Destructive verbs require `--yes`; without it they fail with exit 2 and tell you
the exact command to re-run:

```sh
papyrus unsubscribe <id> --yes            # delete a feed and its articles
papyrus admin cleanup <days> --yes        # also: admin vacuum / admin reset
papyrus folder delete <id> --yes          # likewise tag/rule/highlight delete, newsletter remove
```

## Notes

- Every command takes `--db <path>` (or the `PAPYRUS_DB` env var) if the database
  is not in the desktop app's default location.
- Output is data, not prose. Each list states a definitive total
  (`count: N of M unread`) so you never need to paginate just to learn the size.
- If the answer is "nothing", the command says so explicitly — a zero is an
  answer, not a reason to retry with different flags.
- Prefer the ambient SessionStart hook (`papyrus setup`) so the unread dashboard is
  already in context at the start of a conversation; this skill is the
  lower-overhead alternative that loads only when a feed task comes up.
