import { createClient } from 'contentful';

const SPACE_ID = process.env.CONTENTFUL_SPACE_ID;
const ACCESS_TOKEN = process.env.CONTENTFUL_DELIVERY_TOKEN;
const ENVIRONMENT = process.env.CONTENTFUL_ENVIRONMENT || 'master';
const PRODUCT_ID_FIELD = process.env.CONTENTFUL_PRODUCT_ID_FIELD || 'productId';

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

const resolveProductId = (entry) => {
  const fields = entry?.fields ?? {};
  if (PRODUCT_ID_FIELD && fields[PRODUCT_ID_FIELD]) {
    return String(fields[PRODUCT_ID_FIELD]);
  }
  return entry?.sys?.id ? String(entry.sys.id) : undefined;
};

const mapProductEntry = (entry) => {
  const fields = entry?.fields;
  if (!fields) return null;

  const id = resolveProductId(entry);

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
    console.warn('Contentful credentials are missing. Returning an empty product list.');
    return [];
  }

  const query = {
    content_type: contentTypeId,
  };

  if (PRODUCT_ID_FIELD) {
    query.order = [`fields.${PRODUCT_ID_FIELD}`];
  }

  const entries = await client.getEntries(query);

  return entries.items.map(mapProductEntry).filter(Boolean);
}

export async function fetchProductById(id) {
  if (!id) return null;

  if (!hasContentful) {
    console.warn('Contentful credentials are missing. Unable to fetch product.');
    return null;
  }

  if (!PRODUCT_ID_FIELD) {
    try {
      const entry = await client.getEntry(id);
      return mapProductEntry(entry);
    } catch (error) {
      console.warn(`Contentful entry not found for id "${id}"`, error.message);
      return null;
    }
  }

  try {
    const entries = await client.getEntries({
      content_type: contentTypeId,
      [`fields.${PRODUCT_ID_FIELD}`]: id,
      limit: 1,
    });

    if (entries.items.length > 0) {
      return mapProductEntry(entries.items[0]);
    }
  } catch (error) {
    const isUnknownField =
      error?.response?.status === 422 ||
      error?.message?.toLowerCase().includes('unknown field');
    if (isUnknownField) {
      console.warn(
        `Contentful field "${PRODUCT_ID_FIELD}" not found. Falling back to entry ID lookup.`,
      );
    } else {
      console.error(`Failed to query Contentful by field "${PRODUCT_ID_FIELD}"`, error);
      throw error;
    }
  }

  try {
    const entry = await client.getEntry(id);
    return mapProductEntry(entry);
  } catch (error) {
    console.warn(`Contentful entry not found for id "${id}"`, error.message);
    return null;
  }
}

export const contentfulEnabled = hasContentful;
