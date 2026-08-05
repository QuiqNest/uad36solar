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
