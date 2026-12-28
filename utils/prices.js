// Converts a dollar price or label to integer cents, avoiding decimal rounding.

export function priceToCents(text) {
  const match = text.match(/\$(\d+)\.(\d{2})\s*$/);
  if (!match) throw new Error(`Invalid price: ${text}`);

  const dollars = Number(match[1]);
  const cents = Number(match[2]);
  const result = dollars * 100 + cents;
  if (!Number.isSafeInteger(result)) throw new RangeError('Price is too large');
  return result;
}

export function sumPrices(prices) {
  return prices.reduce((sum, price) => sum + priceToCents(price), 0);
}

export function isAscending(prices) {
  const cents = prices.map(priceToCents);
  return cents.every((price, index) => index === 0 || price >= cents[index - 1]);
}
