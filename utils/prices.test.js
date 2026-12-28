import { test } from 'node:test';
import assert from 'node:assert/strict';
import { priceToCents, sumPrices, isAscending } from './prices.js';

test('prices are parsed and summed in cents', () => {
  assert.equal(priceToCents('Item total: $29.99'), 2999);
  assert.equal(sumPrices(['$29.99', '$9.99']), 3998);
  assert.throws(() => priceToCents('wrong'), /Invalid price/);
});

test('ascending check accepts equal values and rejects incorrect order', () => {
  assert.equal(isAscending(['$7.99', '$9.99', '$9.99']), true);
  assert.equal(isAscending(['$9.99', '$7.99']), false);
});
