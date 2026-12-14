import { z } from 'zod';
import { content, type Language } from './content';
export function contactSchema(lang: Language) {
 const t = content[lang];
 const text = (max: number) => z.string().trim().min(1, t.required).max(max, t.tooLong);
 return z.object({
  name: text(100),
  contact: text(150).refine(value => z.email().safeParse(value).success || (/^[+\d\s().-]+$/.test(value) && value.replace(/\D/g, '').length >= 10 && value.replace(/\D/g, '').length <= 15), t.invalidContact),
  business: text(120), need: text(1200), preferred: z.enum(['pt','en'], { error: t.preferredError }), website: z.string().max(0, t.blocked),
 });
}
export type ContactInput = z.infer<ReturnType<typeof contactSchema>>;
export function composeWhatsApp(input: ContactInput, lang: Language) {
 const d = contactSchema(lang).parse(input);
 const t = content[lang];
 const opening = lang === 'pt' ? 'Olá, Carlos! Vi seu portfólio e quero conversar sobre um site.' : 'Hi Carlos! I saw your portfolio and would like to talk about a website.';
 const text = `${opening}\n\n${t.name}: ${d.name}\n${t.contact}: ${d.contact}\n${t.business}: ${d.business}\n${t.need}: ${d.need}\n${t.preferred}: ${d.preferred === 'pt' ? t.portuguese : t.english}`;
 return `https://wa.me/5583999649722?text=${encodeURIComponent(text)}`;
}
