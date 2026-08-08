import type { NextApiRequest, NextApiResponse } from 'next';

// Placeholder DB function. Replace with your DB access.
async function getProductBySlug(slug) {
  // Example static product for starter
  if (slug === 'sample-tshirt') {
    return {
      id: 1,
      slug: 'sample-tshirt',
      name: 'T-Shirt',
      description: 'Comfortable cotton t-shirt',
      name_translations: { 'en': 'T-Shirt', 'zh-CN': 'T恤' },
      description_translations: { 'en': 'Comfortable cotton t-shirt', 'zh-CN': '舒适的棉质T恤' },
      price_cents: 1999,
      currency: 'CNY',
    };
  }
  return null;
}

function getPreferredLocale(req) {
  return (
    req.query.locale ||
    req.cookies?.NEXT_LOCALE ||
    (req.headers['accept-language'] ? req.headers['accept-language'].toString().split(',')[0] : null) ||
    'zh-CN'
  ).toString();
}

export default async function handler(req, res) {
  const { slug } = req.query;
  const locale = getPreferredLocale(req);
  const product = await getProductBySlug(String(slug));
  if (!product) return res.status(404).json({ error: 'not found' });

  const name = (product.name_translations && product.name_translations[locale]) || product.name_translations['zh-CN'] || product.name;
  const description = (product.description_translations && product.description_translations[locale]) || product.description_translations['zh-CN'] || product.description;

  res.status(200).json({
    id: product.id,
    slug: product.slug,
    name,
    description,
    price_cents: product.price_cents,
    currency: product.currency,
  });
}
