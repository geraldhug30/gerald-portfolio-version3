/**
 * Plain-text sanitizer for untrusted form input.
 *
 * SECURITY — layered XSS defense for the contact form:
 *   1. Validation (zod) rejects anything that isn't a string of sane length.
 *   2. This function strips ALL markup, so stored data never contains HTML.
 *   3. React escapes every value on render; `dangerouslySetInnerHTML` is banned
 *      by ESLint (`react/no-danger`), so stored text can never become markup.
 *   4. The Content-Security-Policy in next.config.mjs blocks injected scripts.
 * Any one layer failing still leaves the others in place.
 */

// Tags whose *contents* are dangerous too, so we drop the whole block, not just the tags.
const DANGEROUS_BLOCKS = /<(script|style|iframe|object|embed|noscript|template)\b[^>]*>[\s\S]*?<\/\1\s*>/gi;

// Any remaining tag-like token: "<" followed by a letter, "/" or "!" (e.g. <b>, </b>, <!-- ).
// "2 < 3" is left alone because "<" is followed by a space.
const TAGS = /<\/?[a-z!][^>]*>/gi;

// Invisible control characters (keeps \t, \n and \r, which are handled below).
// eslint-disable-next-line no-control-regex -- matching control chars is the point here
const CONTROL_CHARS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

export type SanitizeOptions = {
  /** Keep line breaks (for the message body). Single-line fields collapse all whitespace. */
  multiline?: boolean;
  /** Hard cap on output length, applied after cleaning. */
  maxLength?: number;
};

/** Returns a cleaned, markup-free string. Non-string input becomes "". */
export function sanitizeText(input: unknown, options: SanitizeOptions = {}): string {
  if (typeof input !== "string") return "";

  // NFKC folds look-alike characters (e.g. full-width "＜") into ASCII so they can't dodge the regexes.
  let out = input.normalize("NFKC");

  out = out.replace(DANGEROUS_BLOCKS, "").replace(TAGS, "").replace(CONTROL_CHARS, "");

  if (options.multiline) {
    out = out
      .replace(/\r\n?/g, "\n") // normalize Windows/Mac line endings
      .replace(/[ \t]+/g, " ") // collapse runs of spaces/tabs
      .replace(/ *\n */g, "\n") // trim spaces around line breaks
      .replace(/\n{3,}/g, "\n\n"); // at most one blank line between paragraphs
  } else {
    out = out.replace(/\s+/g, " ");
  }

  out = out.trim();
  if (options.maxLength !== undefined) out = out.slice(0, options.maxLength).trim();
  return out;
}
