/**
 * Formats a price in Norwegian style, e.g. 1500 -> "NOK 1 500"
 * @param amount - the price in NOK
 */
export function formatPrice(amount: number): string {
  return `NOK ${amount.toLocaleString("nb-NO")}`;
}
