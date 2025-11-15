//this files handles resolving product images based on given keys or URLs
//all placeholder images are stored in the public/images folder
const placeholderMap = {
  bathsoak: '/images/bathSoakPlaceHolder.png',
  cream: '/images/creamMoisturizerPlaceHolder.png',
  lotion: '/images/lotionPlaceHolder.png',
  roommist: '/images/roomMistPlaceHolder.png',
  serum: '/images/serumPlaceHolder.png',
  soap: '/images/soapPlaceHolder.png',
  candle: '/images/candlePlaceHolder.png'
};

const defaultPlaceholder = '/images/soapPlaceHolder.png';

export function resolveProductImage(imageKey) {
  if (!imageKey) {
    return defaultPlaceholder;
  }

  if (typeof imageKey === 'string') {
    if (imageKey.startsWith('http')) {
      return imageKey;
    }
    if (imageKey.startsWith('/images/')) {
      return imageKey;
    }
    const normalized = imageKey.toLowerCase();
    if (placeholderMap[normalized]) {
      return placeholderMap[normalized];
    }
  }

  return defaultPlaceholder;
}
