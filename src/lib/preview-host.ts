const SUFFIXES = [".lovable.app", ".gpt-eng.com", ".gptengineer.run"];
const STATIC_PREVIEW = /^(?:id-preview|preview)(?:-[a-z0-9]+)?--.+$/;
const LIVE_PREVIEW = /^live--[0-9a-f-]{36}(?:-thr[_-][a-z0-9]+)?$/;
const DEV_PROJECT = /^project--[0-9a-f-]{36}-dev$/;

/**
 * True on the editor's preview addresses and on a local machine, false on the published site.
 * It only picks which behaviour to show (such as testing shortcuts); it never grants access.
 */
export function isPreviewHost(hostname: string) {
  const host = hostname.toLowerCase();
  if (host === "localhost" || host === "127.0.0.1") return true;
  if (host.endsWith(".lovableproject.com") || host.endsWith(".lovableproject-dev.com")) return true;

  const suffix = SUFFIXES.find((s) => host.endsWith(s));
  if (!suffix) return false;
  const labels = host.slice(0, -suffix.length).split(".");
  const first = labels[0] ?? "";

  if (STATIC_PREVIEW.test(first)) return labels.length <= 2;
  if (DEV_PROJECT.test(first)) return labels.length === 1;
  if (LIVE_PREVIEW.test(first)) return labels.length === 2;
  return false;
}
