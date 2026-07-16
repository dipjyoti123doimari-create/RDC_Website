/**
 * Minimal className joiner. Filters falsy values and joins with a space.
 * Kept dependency-free (no clsx/tailwind-merge) to keep the bundle lean;
 * add tailwind-merge later only if class-conflict resolution is needed.
 */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}
