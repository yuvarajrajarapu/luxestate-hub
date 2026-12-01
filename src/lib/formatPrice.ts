import { getPriceUnitSuffix } from '@/lib/price-units';

export function formatPropertyPrice(price: number, priceUnit?: string): string {
  let formatted: string;

  if (price >= 10000000) {
    formatted = `₹${(price / 10000000).toFixed(price % 10000000 === 0 ? 0 : 1)} Cr`;
  } else if (price >= 100000) {
    formatted = `₹${(price / 100000).toFixed(price % 100000 === 0 ? 0 : 1)} L`;
  } else {
    formatted = `₹${price.toLocaleString('en-IN')}`;
  }

  return `${formatted}${getPriceUnitSuffix(priceUnit)}`;
}
