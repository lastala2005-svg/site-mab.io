/** Сервис языка: хранит выбранный язык и запоминает его между визитами. */

import { DEFAULT_LANGUAGE, SUPPORTED_LANGUAGES, LANGUAGE_STORAGE_KEY } from '../config/site-config.js';
import { readFromStorage, writeToStorage } from '../utils/storage.js';

function loadSavedLanguage() {
  const savedLanguage = readFromStorage(LANGUAGE_STORAGE_KEY);
  return SUPPORTED_LANGUAGES.includes(savedLanguage) ? savedLanguage : DEFAULT_LANGUAGE;
}

let currentLanguage = loadSavedLanguage();

export function getCurrentLanguage() {
  return currentLanguage;
}

/** Меняет язык, если он поддерживается. Возвращает true при успехе. */
export function setCurrentLanguage(language) {
  if (!SUPPORTED_LANGUAGES.includes(language)) return false;
  currentLanguage = language;
  writeToStorage(LANGUAGE_STORAGE_KEY, language);
  document.documentElement.lang = language;
  return true;
}
