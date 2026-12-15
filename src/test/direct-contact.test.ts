import { describe, expect, it } from 'vitest';
import { email, instagram, whatsapp } from '../components/portfolio/content';
describe('Carlos direct contacts', () => {
 for (const lang of ['pt', 'en'] as const) it(`uses Carlos's exact WhatsApp destination in ${lang}`, () => {
  const url = new URL(whatsapp[lang]);
  expect(url.origin).toBe('https://wa.me');
  expect(url.pathname).toBe('/5583999649722');
  expect(url.searchParams.get('text')).toContain(lang === 'pt' ? 'Olá, Carlos.' : 'Hi Carlos,');
 });
 it('uses the authorized Instagram and email', () => {
  expect(instagram).toBe('https://www.instagram.com/daniell_eth/');
  expect(email).toBe('danielpimentelcd@gmail.com');
 });
});
