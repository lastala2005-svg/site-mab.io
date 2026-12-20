/**
 * Точка входа приложения. Только собирает модули вместе:
 *   config/    — настройки и список страниц
 *   data/      — данные и переводы
 *   services/  — логика (язык, переводы, проверка формы)
 *   ui/        — отображение и обработчики событий
 *   utils/     — вспомогательные функции
 */

import { getCurrentLanguage, setCurrentLanguage } from './services/language-service.js';
import { renderSiteHeader, renderSiteFooter } from './ui/layout.js';
import { applyTranslations, updateDocumentTitle } from './ui/translate-dom.js';
import { initLanguageSwitcher, highlightActiveLanguage } from './ui/language-switcher.js';
import { initMobileMenu } from './ui/mobile-menu.js';
import { renderSpecialtiesList } from './ui/specialties-list.js';
import { renderNewsList, renderLatestNews } from './ui/news-list.js';
import { renderAdmissionDocuments } from './ui/admission-documents.js';
import { renderContactDetails } from './ui/contact-details.js';
import { initContactForm } from './ui/contact-form.js';
import { selectOne } from './utils/dom.js';

/**
 * Динамические блоки страниц: контейнер (id) и функция отрисовки.
 * Блок рисуется только на той странице, где есть его контейнер.
 */
const DYNAMIC_BLOCKS = [
  { containerId: 'specialties-list', render: renderSpecialtiesList },
  { containerId: 'news-list', render: renderNewsList },
  { containerId: 'latest-news-list', render: renderLatestNews },
  { containerId: 'admission-documents-list', render: renderAdmissionDocuments },
];

const currentPageId = document.body.dataset.page;

/** Перерисовывает всё, что зависит от языка. */
function refreshPageContent() {
  const language = getCurrentLanguage();

  DYNAMIC_BLOCKS.forEach(({ containerId, render }) => {
    const container = selectOne(`#${containerId}`);
    if (container) render(container, language);
  });

  applyTranslations(language);
  updateDocumentTitle(currentPageId, language);
  highlightActiveLanguage(language);
}

function handleLanguageSelected(language) {
  if (setCurrentLanguage(language)) refreshPageContent();
}

function startApplication() {
  document.documentElement.lang = getCurrentLanguage();

  renderSiteHeader(currentPageId);
  renderSiteFooter();
  renderContactDetails();

  initMobileMenu();
  initLanguageSwitcher(handleLanguageSelected);
  initContactForm(refreshPageContent);

  refreshPageContent();
}

startApplication();
