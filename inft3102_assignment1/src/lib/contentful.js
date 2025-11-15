import { createClient } from 'contentful';
import fallbackProducts from '../data/products.json';

const SPACE_ID = process.env.CONTENTFUL_SPACE_ID;
const ACCESS_TOKEN = process.env.CONTENTFUL_DELIVERY_TOKEN;
const ENVIRONMENT = process.env.CONTENTFUL_ENVIRONMENT || 'master';

const contentTypeId = process.env.CONTENTFUL_PRODUCT_CONTENT_TYPE || 'product';

let client = null;

if (SPACE_ID && ACCESS_TOKEN) {
  client = createClient({
    space: SPACE_ID,
    accessToken: ACCESS_TOKEN,
    environment: ENVIRONMENT,
  });
}

const hasContentful = Boolean(client);

const normalizeAssetUrl = (asset) => {
  const fileUrl = asset?.fields?.file?.url;
  if (!fileUrl) return null;
  return fileUrl.startsWith('http') ? fileUrl : `https:${fileUrl}`;
};

const mapProductEntry = (entry) => {
  const fields = entry?.fields;
  if (!fields) return null;

  const id = String(fields.productId ?? entry.sys.id);

  return {
    id,
    name: fields.name ?? 'Untitled Product',
    price: typeof fields.price === 'number' ? fields.price : Number(fields.price) || 0,
    image: normalizeAssetUrl(fields.image) ?? fields.imageUrl ?? null,
    description: fields.description ?? '',
    longDescription: fields.longDescription ?? '',
    category: fields.category ?? 'General',
    texture: fields.texture ?? '',
    scentProfile: fields.scentProfile ?? '',
    stock: fields.stock ?? '',
    specs: fields.specs ?? {},
    keyIngredients: Array.isArray(fields.keyIngredients) ? fields.keyIngredients : [],
    notes: fields.notes ?? {},
  };
};

export async function fetchProducts() {
  if (!hasContentful) {
    return fallbackProducts;
  }

  const entries = await client.getEntries({
    content_type: contentTypeId,
    order: ['fields.name'],
  });

  return entries.items.map(mapProductEntry).filter(Boolean);
}

export async function fetchProductById(id) {
  if (!id) return null;

  if (!hasContentful) {
    return fallbackProducts.find((product) => String(product.id) === String(id)) ?? null;
  }

  const entries = await client.getEntries({
    content_type: contentTypeId,
    'fields.productId': id,
    limit: 1,
  });

  if (entries.items.length > 0) {
    return mapProductEntry(entries.items[0]);
  }

  // fallback: try fetching by entry ID
  try {
    const entry = await client.getEntry(id);
    return mapProductEntry(entry);
  } catch (error) {
    console.warn(`Contentful entry not found for id "${id}"`, error.message);
    return null;
  }
}

export const contentfulEnabled = hasContentful;
