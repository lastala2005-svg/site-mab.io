/** Сервис переводов: поиск текста по ключу. Не знает о DOM. */

import { TRANSLATIONS } from '../data/translations/index.js';
import { DEFAULT_LANGUAGE } from '../config/site-config.js';

/** Есть ли перевод для ключа на указанном языке. */
export function hasTranslation(key, language) {
  return Boolean(TRANSLATIONS[language]) && key in TRANSLATIONS[language];
}

/**
 * Возвращает перевод по ключу.
 * Если на выбранном языке текста нет — берётся язык по умолчанию, затем сам ключ.
 */
export function translate(key, language) {
  if (hasTranslation(key, language)) return TRANSLATIONS[language][key];
  if (hasTranslation(key, DEFAULT_LANGUAGE)) return TRANSLATIONS[DEFAULT_LANGUAGE][key];
  return key;
}
