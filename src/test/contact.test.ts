import { describe, expect, it } from 'vitest';
import { contactSchema, composeWhatsApp } from '../components/portfolio/contact';
const valid = { name: 'Visitor', contact: '+55 83 99964-9722', business: 'Local business', need: 'A bilingual website', preferred: 'en' as const, website: '' };
describe('Privacy-first WhatsApp contact', () => {
 it('requires all details', () => expect(contactSchema('en').safeParse({ ...valid, name: ' ' }).success).toBe(false));
 it('accepts email or a phone with area code', () => { expect(contactSchema('pt').safeParse({ ...valid, contact: 'person@example.com' }).success).toBe(true); expect(contactSchema('pt').safeParse({ ...valid, contact: '123' }).success).toBe(false); });
 it('rejects honeypot submissions', () => expect(contactSchema('en').safeParse({ ...valid, website: 'spam' }).success).toBe(false));
 it('bounds message length', () => expect(contactSchema('pt').safeParse({ ...valid, need: 'a'.repeat(1201) }).success).toBe(false));
 it('composes an encoded message for the exact owner and preferred language', () => { const url = new URL(composeWhatsApp({ ...valid, name: 'Ana & João' }, 'pt')); expect(url.pathname).toBe('/5583999649722'); expect(url.searchParams.get('text')).toContain('Seu nome: Ana & João'); expect(url.searchParams.get('text')).toContain('Idioma de preferência: Inglês'); });
 it('composes complete English details', () => expect(new URL(composeWhatsApp(valid, 'en')).searchParams.get('text')).toContain('What do you need?: A bilingual website'));
});
