/**
 * Joins class names, skipping empty ones.
 * cx("card", isActive && "active") → "card active" or "card"
 */
export function cx(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}
