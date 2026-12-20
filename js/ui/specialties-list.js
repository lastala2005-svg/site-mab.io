/** Отображение списка специальностей на основе data/specialties.js. */

import { SPECIALTIES, LANGUAGE_GROUP_TRANSLATION_KEYS } from '../data/specialties.js';
import { translate, hasTranslation } from '../services/translation-service.js';
import { createElement, clearElement } from '../utils/dom.js';

/** Добавляет в карточку необязательный абзац, если для него есть перевод. */
function appendOptionalParagraph(card, translationKey, language, className) {
  if (!hasTranslation(translationKey, language)) return;
  card.append(createElement('p', { className, text: translate(translationKey, language) }));
}

function createSpecialtyCard(specialty, language) {
  const card = createElement('div', { className: 'specialty-card' });
  card.append(createElement('h3', { text: translate(`specialty.${specialty.id}.name`, language) }));

  if (specialty.code) {
    card.append(createElement('small', { className: 'specialty-card__code', text: specialty.code }));
  }

  card.append(createElement('p', { text: translate(`specialty.${specialty.id}.qualification`, language) }));
  appendOptionalParagraph(card, `specialty.${specialty.id}.description`, language);
  appendOptionalParagraph(card, `specialty.${specialty.id}.subjects`, language, 'specialty-card__details');

  const languageGroupKey = LANGUAGE_GROUP_TRANSLATION_KEYS[specialty.languageGroups];
  if (languageGroupKey) {
    card.append(createElement('p', { className: 'specialty-card__details', text: translate(languageGroupKey, language) }));
  }

  return card;
}

export function renderSpecialtiesList(container, language) {
  clearElement(container);
  SPECIALTIES.forEach((specialty) => container.append(createSpecialtyCard(specialty, language)));
}
