// Full-text extraction orchestration: Rust fetches and charset-decodes the
// page, `webxtract` (browser bundle) finds the article in the webview, and Rust
// sanitizes + stores the result. Keeping the model bundle on a dynamic import
// means its top-level model decompression only runs when extraction is first
// used — an unsupported webview fails the extraction, not app startup.

import { invoke } from "@tauri-apps/api/core";

interface ExtractionPage {
  html: string;
  url: string;
}

/** A localisable coded error, matching Rust `AppError`'s `{ code, detail }`. */
function coded(code: string): { code: string; detail: string | null } {
  return { code, detail: null };
}

async function loadWebxtract(): Promise<typeof import("webxtract")> {
  try {
    return await import("webxtract");
  } catch (e) {
    const reason = e instanceof Error ? e.message : String(e);
    throw new Error(`webxtract is unavailable on this system: ${reason}`);
  }
}

/**
 * Fetch the article page, extract its main content with webxtract, and save
 * the sanitized HTML. Resolves to the sanitized HTML stored in the database.
 */
export async function extractFulltext(articleId: number): Promise<string> {
  const page = await invoke<ExtractionPage>("fetch_extraction_page", {
    articleId,
  });

  const webxtract = await loadWebxtract();

  let result: Awaited<ReturnType<typeof webxtract.extract>>;
  try {
    result = await webxtract.extract(page.html, {
      url: page.url,
      formats: ["html"],
    });
  } catch (e) {
    const code = (e as { code?: unknown } | null)?.code;
    if (code === "emptyInput" || code === "parseError") {
      throw coded("noExtractableContent");
    }
    const message = e instanceof Error ? e.message : String(e);
    throw new Error(`Extraction failed: ${message}`);
  }

  const html = result.html ?? "";
  if (!html.trim()) throw coded("noExtractableContent");

  return invoke<string>("save_extracted_fulltext", {
    articleId,
    html,
    image: result.image ?? null,
    baseUrl: page.url,
  });
}
