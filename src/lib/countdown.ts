export const MANDATE = new Date('2026-11-02T00:00:00-05:00');

/**
 * Days and months remaining until the UAD 3.6 mandate. Called at build time to
 * render the SSR markup and again in the browser after hydration, so the copy
 * is correct on every page load no matter when the site was last built.
 */
export function countdownFrom(now: Date = new Date()) {
  const daysLeft = Math.max(0, Math.ceil((MANDATE.getTime() - now.getTime()) / 86400000));
  const monthsLeft = Math.max(0, Math.round(daysLeft / 30.44));
  return { daysLeft, monthsLeft };
}

/**
 * Returns the countdown fragment used in headline copy, e.g. "3 months",
 * "1 month", "18 days", "1 day". Falls back to days once monthsLeft rounds
 * down to zero so the copy never reads "0 months".
 */
export function countdownLabel(monthsLeft: number, daysLeft: number): string {
  if (monthsLeft >= 1) {
    return `${monthsLeft} ${monthsLeft === 1 ? 'month' : 'months'}`;
  }
  return `${daysLeft} ${daysLeft === 1 ? 'day' : 'days'}`;
}

/** The "You are here" timeline label, e.g. "Aug 5, 2026". */
export function todayLabel(now: Date = new Date()): string {
  return now.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}
