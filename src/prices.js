// The price table: products with a name, a price in cents and whether they are still sold.
export const products = [
  { sku: 'CAF-250', name: 'Café 250 g', cents: 1890, active: true },
  { sku: 'ACU-1K', name: 'Açúcar 1 kg', cents: 549, active: true },
  { sku: 'LEI-1L', name: 'Leite 1 L', cents: 629, active: false },
];

/** Price in reais, with a comma, as the sales team writes it: 1890 -> "18,90". */
export const reais = (cents) => (cents / 100).toFixed(2).replace('.', ',');

export const activeProducts = (list = products) => list.filter((p) => p.active);

/** Total of a list of products, in cents. */
export const total = (list) => list.reduce((sum, p) => sum + p.cents, 0);
