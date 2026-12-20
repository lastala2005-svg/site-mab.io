/** Применяет переводы к странице: подставляет тексты в элементы с атрибутом data-i18n. */

import { PAGES } from '../config/site-config.js';
import { translate } from '../services/translation-service.js';
import { selectAll } from '../utils/dom.js';

export function applyTranslations(language) {
  selectAll('[data-i18n]').forEach((element) => {
    element.textContent = translate(element.dataset.i18n, language);
  });
}

/** Заголовок вкладки: «Название страницы — Колледж МАБ» (на главной — общий заголовок сайта). */
export function updateDocumentTitle(currentPageId, language) {
  if (currentPageId === 'home') {
    document.title = translate('site.title', language);
    return;
  }
  const currentPage = PAGES.find((page) => page.id === currentPageId);
  const pageTitle = currentPage ? translate(currentPage.titleKey, language) : '';
  document.title = `${pageTitle} — ${translate('site.name', language)}`;
}
