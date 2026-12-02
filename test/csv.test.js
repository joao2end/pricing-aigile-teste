import assert from 'node:assert/strict';
import { test } from 'node:test';
import { toCsv } from '../src/csv.js';

// I-002, example 1: three products give a CSV with a header and three lines.
test('a table with 3 products exports a header and 3 lines', () => {
  const list = [
    { sku: 'A', name: 'Um', cents: 100, active: true },
    { sku: 'B', name: 'Dois', cents: 250, active: true },
    { sku: 'C', name: 'Três', cents: 1999, active: true },
  ];
  assert.equal(toCsv(list), 'sku;produto;preco\nA;Um;1,00\nB;Dois;2,50\nC;Três;19,99\n');
});

// I-002, example 2: an empty table exports nothing and says so.
test('an empty table exports nothing', () => {
  assert.throws(() => toCsv([]), /Nada para exportar/);
});

// Answer from the client (2026-12-02): only active products go in the file.
test('inactive products stay out', () => {
  assert.equal(toCsv([{ sku: 'X', name: 'Fora', cents: 1, active: false }, { sku: 'Y', name: 'Dentro', cents: 2, active: true }]), 'sku;produto;preco\nY;Dentro;0,02\n');
});
