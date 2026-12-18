/**
 * Localize a persisted enum value for display without changing the persisted value.
 * Falls back to the supplied fallback (or the raw value) when no translation key exists.
 */
export function enumLabel(raw: string, fallback?: string): string {
  if (!raw) return fallback ?? "";
  const slug = raw
    .toLowerCase()
    .replace(/[\/\s]+/g, "-")
    .replace(/[^a-z0-9_-]/g, "");
  const key = `lancer.enum.${slug}`;
  const label = game.i18n.localize(key);
  return label === key ? (fallback ?? raw) : label;
}
