import en from '@/messages/en.json'; import ar from '@/messages/ar.json';
export const locales=['en','ar'] as const; export type Locale=typeof locales[number];
export const messages={en,ar}; export function isLocale(v:string):v is Locale{return locales.includes(v as Locale)}
