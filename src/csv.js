import { activeProducts, reais } from './prices.js';

/** The price table as CSV with semicolons, which Excel in Portuguese opens directly. */
export function toCsv(list) {
  const rows = activeProducts(list);
  if (!rows.length) throw new Error('Nada para exportar');
  return ['sku;produto;preco', ...rows.map((p) => `${p.sku};${p.name};${reais(p.cents)}`)].join('\n') + '\n';
}
