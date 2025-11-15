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
    author: fields.author ?? '',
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

async function fetchEntryCollection(queryOverrides = {}) {
  if (!hasContentful) {
    console.warn('Contentful credentials are missing. Returning no products.');
    return { items: [], total: 0 };
  }

  const query = {
    content_type: contentTypeId,
    ...queryOverrides,
  };

  if (PRODUCT_ID_FIELD && !query.order) {
    query.order = [`fields.${PRODUCT_ID_FIELD}`];
  }

  const response = await client.getEntries(query);
  return {
    items: response.items.map(mapProductEntry).filter(Boolean),
    total: response.total,
  };
}

export async function fetchProducts(options = {}) {
  const { items } = await fetchEntryCollection(options);
  return items;
}

export async function fetchProductsPage({ page = 1, pageSize = 10 } = {}) {
  const safePage = Math.max(1, page);
  const limit = Math.max(1, pageSize);
  const skip = (safePage - 1) * limit;
  return fetchEntryCollection({ limit, skip });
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
    const { items } = await fetchEntryCollection({
      limit: 1,
      [`fields.${PRODUCT_ID_FIELD}`]: id,
    });
    if (items.length > 0) {
      return items[0];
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
