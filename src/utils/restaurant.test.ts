import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsAppUrl,
  buildPhoneHref,
  buildGoogleMapsSearchUrl,
  buildGoogleReviewsSearchUrl,
  buildInstagramPostUrl,
} from './links';
import { OPENING_HOURS, getOperatingStatusFromClock } from './hours';

test('buildWhatsAppUrl encodes default greeting and phone digits cleanly', () => {
  const url = buildWhatsAppUrl();
  assert.equal(
    url,
    'https://wa.me/5551998783621?text=Ol%C3%A1!%20Gostaria%20de%20saber%20mais%20sobre%20o%20Restaurante%20Manjeric%C3%A3o.'
  );
});

test('buildWhatsAppUrl omits query parameter when message is blank', () => {
  assert.equal(buildWhatsAppUrl('   ', '+55 (51) 99878-3621'), 'https://wa.me/5551998783621');
});

test('buildPhoneHref strips formatting and prefixes tel:+', () => {
  assert.equal(buildPhoneHref('+55 51 99878-3621'), 'tel:+5551998783621');
});

test('buildGoogleMapsSearchUrl includes full Ipanema address', () => {
  const url = buildGoogleMapsSearchUrl();
  assert.ok(url.startsWith('https://www.google.com/maps/search/?api=1&query='));
  assert.ok(decodeURIComponent(url).includes('Av. Eduardo Prado, 1530'));
  assert.ok(decodeURIComponent(url).includes('91751-000'));
});

test('buildGoogleReviewsSearchUrl generates encoded search link', () => {
  const url = buildGoogleReviewsSearchUrl();
  assert.ok(url.startsWith('https://www.google.com/search?q='));
  assert.ok(decodeURIComponent(url).includes('Restaurante Manjericão'));
});

test('buildInstagramPostUrl uses specific post URL when valid and falls back to official profile', () => {
  assert.equal(
    buildInstagramPostUrl(null),
    'https://www.instagram.com/restaurantemanjericao.poa/'
  );
  assert.equal(
    buildInstagramPostUrl('   '),
    'https://www.instagram.com/restaurantemanjericao.poa/'
  );
  assert.equal(
    buildInstagramPostUrl('https://www.instagram.com/p/ABC123/'),
    'https://www.instagram.com/p/ABC123/'
  );
});

test('OPENING_HOURS contains all 7 days with exact schedule', () => {
  assert.equal(OPENING_HOURS.length, 7);
  const openDays = OPENING_HOURS.filter((d) => d.isOpenDay);
  const closedDays = OPENING_HOURS.filter((d) => !d.isOpenDay);
  assert.equal(openDays.length, 5);
  assert.equal(closedDays.length, 2);
  for (const day of openDays) {
    assert.equal(day.hoursLabel, '11:30 às 14:30');
  }
  for (const day of closedDays) {
    assert.equal(day.hoursLabel, 'Fechado');
  }
});

test('getOperatingStatusFromClock evaluates open, pre-open, post-close, and weekend boundaries', () => {
  // Segunda-feira 10:00 -> antes de abrir
  const mondayMorning = getOperatingStatusFromClock(1, 10 * 60);
  assert.equal(mondayMorning.isOpenNow, false);
  assert.equal(mondayMorning.statusLabel, 'Abre hoje às 11:30');

  // Quarta-feira 11:30 -> aberto (inclusive)
  const wedOpen = getOperatingStatusFromClock(3, 11 * 60 + 30);
  assert.equal(wedOpen.isOpenNow, true);
  assert.equal(wedOpen.statusLabel, 'Aberto agora');

  // Quarta-feira 14:30 -> fechado (exclusive)
  const wedClose = getOperatingStatusFromClock(3, 14 * 60 + 30);
  assert.equal(wedClose.isOpenNow, false);
  assert.equal(wedClose.statusLabel, 'Encerrado por hoje');
  assert.ok(wedClose.detailLabel.includes('amanhã'));

  // Sexta-feira 15:00 -> retorna segunda
  const friAfter = getOperatingStatusFromClock(5, 15 * 60);
  assert.equal(friAfter.isOpenNow, false);
  assert.ok(friAfter.detailLabel.includes('segunda-feira'));

  // Sábado e Domingo -> fechados
  assert.equal(getOperatingStatusFromClock(6, 12 * 60).statusLabel, 'Fechado hoje');
  assert.equal(getOperatingStatusFromClock(0, 12 * 60).statusLabel, 'Fechado hoje');
});
