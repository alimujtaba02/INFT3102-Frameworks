import { fetchProducts } from '../../../lib/contentfulDelivery';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  try {
    const products = await fetchProducts();
    return res.status(200).json({ products });
  } catch (error) {
    console.error('Failed to fetch products from Contentful', error);
    return res.status(500).json({ error: 'Failed to fetch products' });
  }
}
