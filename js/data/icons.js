/**
 * Векторные иконки (SVG). viewBox + внутренняя разметка.
 * Разметка — собственные константы проекта, пользовательские данные сюда не попадают.
 */
export const ICONS = {
  logo: {
    viewBox: '0 0 48 46',
    markup:
      '<path d="M3 8Q13 6 24 11Q35 6 45 8V30Q35 28 24 33Q13 28 3 30Z" fill="#2a4b8d"/>' +
      '<path d="M24 11V33" stroke="#fff" stroke-width="1.2"/>' +
      '<circle cx="24" cy="32" r="10" fill="#e0262a"/>' +
      '<path d="M24 33a1.5 1.5 0 1 1 1.5-1.5 3.5 3.5 0 1 1-3.5-3.5 5.5 5.5 0 0 1 5.5 5.5" fill="none" stroke="#fff" stroke-width="1.8"/>' +
      '<path d="M25 21c1-3 4-4 6-3-1 3-3 4-6 3z" fill="#3a9d4a"/>',
  },
  whatsapp: {
    viewBox: '0 0 24 24',
    markup:
      '<path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z"/>',
  },
  send: {
    viewBox: '0 0 24 24',
    markup: '<path d="M2 21l21-9L2 3v7l15 2-15 2z"/>',
  },
  facebook: {
    viewBox: '0 0 24 24',
    markup:
      '<path d="M13.5 22v-8.5h2.9l.5-3.5h-3.4V7.8c0-1 .3-1.7 1.7-1.7H17V3.1C16.7 3.1 15.7 3 14.5 3 12 3 10.4 4.5 10.4 7.2V10H7.5v3.5h2.9V22z"/>',
  },
  instagram: {
    viewBox: '0 0 24 24',
    markup:
      '<rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/>' +
      '<circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/>' +
      '<circle cx="17.5" cy="6.5" r="1.2"/>',
  },
  tiktok: {
    viewBox: '0 0 24 24',
    markup:
      '<path d="M16.5 3c.3 2.5 1.7 4 4 4.2v3c-1.5.1-2.9-.4-4-1.2V15c0 3.9-3.2 6.5-6.7 5.8-3.1-.6-5-3.6-4.2-6.7.7-2.6 3.2-4.2 5.9-3.8v3.2c-1.7-.5-3.2.7-3.1 2.3.1 1.4 1.4 2.3 2.7 2 1-.2 1.6-1 1.6-2.1V3z"/>',
  },
};
