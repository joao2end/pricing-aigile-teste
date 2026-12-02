import assert from 'node:assert/strict';
import { test } from 'node:test';
import { activeProducts, products, reais } from '../src/prices.js';

test('prices are written in reais with a comma', () => {
  assert.equal(reais(1890), '18,90');
  assert.equal(reais(549), '5,49');
});

test('only active products are listed', () => {
  assert.deepEqual(activeProducts(products).map((p) => p.sku), ['CAF-250', 'ACU-1K']);
});
