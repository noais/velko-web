import type { Locale } from './homepage';

// Where each home page language lives, and the pages it links to. The Spanish
// Terms and Privacy Policy are drafts in review (drafts/README.md), so Spanish
// links to the English ones until they are published.
export const locales: Record<Locale, {
  tag: 'pt-PT' | 'en' | 'es'; og: string; name: string; home: string; get: string; privacy: string; terms: string;
}> = {
  pt: { tag: 'pt-PT', og: 'pt_PT', name: 'Português', home: '/', get: '/get/', privacy: '/pt/privacidade/', terms: '/pt/termos/' },
  es: { tag: 'es', og: 'es_ES', name: 'Español', home: '/es/', get: '/get/?lang=es', privacy: '/privacy/', terms: '/terms/' },
  en: { tag: 'en', og: 'en_GB', name: 'English', home: '/en/', get: '/get/?lang=en', privacy: '/privacy/', terms: '/terms/' },
};
