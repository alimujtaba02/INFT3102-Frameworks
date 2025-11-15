import { fetchProductById } from '../../../lib/contentful';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const { id } = req.query;

  try {
    const product = await fetchProductById(id);

    if (!product) {
      return res.status(404).json({ error: 'Product Not Found' });
    }

    return res.status(200).json({ product });
  } catch (error) {
    console.error(`Failed to fetch product ${id} from Contentful`, error);
    return res.status(500).json({ error: 'Failed to fetch product' });
  }
}
