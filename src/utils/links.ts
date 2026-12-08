import { RESTAURANT_INFO } from '../config/restaurant';

export function buildWhatsAppUrl(
  message: string = RESTAURANT_INFO.whatsappDefaultMessage,
  phoneDigits: string = RESTAURANT_INFO.phoneDigits
): string {
  const cleanDigits = phoneDigits.replace(/\D/g, '');
  const trimmedMessage = message.trim();
  if (!trimmedMessage) {
    return `https://wa.me/${cleanDigits}`;
  }
  return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(trimmedMessage)}`;
}

export function buildPhoneHref(
  phoneDigits: string = RESTAURANT_INFO.phoneDigits
): string {
  const cleanDigits = phoneDigits.replace(/\D/g, '');
  return `tel:+${cleanDigits}`;
}

export function buildGoogleMapsSearchUrl(
  query: string = `${RESTAURANT_INFO.name}, ${RESTAURANT_INFO.addressLine}, ${RESTAURANT_INFO.neighborhood}, ${RESTAURANT_INFO.city} - ${RESTAURANT_INFO.state}, ${RESTAURANT_INFO.postalCode}`
): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function buildGoogleMapsEmbedUrl(
  query: string = `${RESTAURANT_INFO.addressLine}, ${RESTAURANT_INFO.neighborhood}, ${RESTAURANT_INFO.city} - ${RESTAURANT_INFO.state}, ${RESTAURANT_INFO.postalCode}`
): string {
  return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&t=&z=16&ie=UTF8&iwloc=&output=embed`;
}

export function buildGoogleReviewsSearchUrl(): string {
  const query = `${RESTAURANT_INFO.name} ${RESTAURANT_INFO.neighborhood} ${RESTAURANT_INFO.city} avaliações`;
  return `https://www.google.com/search?q=${encodeURIComponent(query)}`;
}

export function buildInstagramPostUrl(
  postUrl: string | null | undefined,
  profileUrl: string = RESTAURANT_INFO.instagramUrl
): string {
  const trimmed = postUrl?.trim();
  if (trimmed && /^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }
  return profileUrl;
}
