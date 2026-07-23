export function formatPrice(price: number): string {
  if (price >= 1_000_000) {
    const m = price / 1_000_000;
    return `KES ${m % 1 === 0 ? m.toFixed(0) : m.toFixed(2).replace(/0+$/, "")}M`;
  }
  return `KES ${(price / 1_000).toFixed(0)}K`;
}

export function formatMileage(km: number): string {
  return `${km.toLocaleString()} km`;
}
