<div align="center">

<img src="docs/logo.svg" alt="Papyrus" width="96" height="96" />

# Papyrus

**A fast, native RSS reader — offline-first, local, and calm.**

<img src="docs/screenshot.webp" alt="Papyrus" width="820" />

</div>

Papyrus is a desktop RSS reader backed by **one local database** — no account, no cloud.

## Features

- **Feeds & folders** — subscribe, organize, and import/export OPML.
- **Smart views** — All, Unread, Starred, and Read Later, with live counts.
- **Tags & rules** — color-coded tags and rules that tag new articles automatically.
- **Full-text** — fetch and clean the complete article when a feed ships only a summary.
- **AI** — summaries, ask-the-article Q&A, and digests. Bring your own API key.
- **Audio** — a built-in player that follows you from article to article.
- **FreshRSS sync** — keep read state in step with a FreshRSS server.
- **Local-first** — everything stays on your machine. No account, no cloud.
- **Localized** — English, Japanese, and Simplified Chinese.

## Install

| Platform | How |
| --- | --- |
| **macOS** | `brew install --cask PrinOrange/papyrus/papyrus` — or grab the `.dmg` |
| **Windows** | Download the `.msi` installer |
| **Linux** | Download the `.AppImage` or `.deb` |

All packages live on the **[latest release](https://github.com/PrinOrange/papyrus/releases/latest)**.
The macOS builds are Developer ID signed and notarized.

## Acknowledgements

Full-text extraction is powered by [webxtract](https://github.com/taehnkim/webxtract) (MIT).
See [docs/third-party-notices.md](docs/third-party-notices.md) for its license and
bundled parser notices.
