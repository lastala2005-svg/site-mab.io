/** Поведение переключателя языка. */

import { selectAll } from '../utils/dom.js';

/** @param {(language: string) => void} onLanguageSelected - вызывается при выборе языка. */
export function initLanguageSwitcher(onLanguageSelected) {
  selectAll('.language-switcher__button').forEach((button) => {
    button.addEventListener('click', () => onLanguageSelected(button.dataset.language));
  });
}

/** Подсвечивает кнопку активного языка. */
export function highlightActiveLanguage(language) {
  selectAll('.language-switcher__button').forEach((button) => {
    button.classList.toggle('is-active', button.dataset.language === language);
  });
}
