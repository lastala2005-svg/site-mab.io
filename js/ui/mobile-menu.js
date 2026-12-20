/** Открытие и закрытие меню на узких экранах. */

import { selectOne } from '../utils/dom.js';

export function initMobileMenu() {
  const toggleButton = selectOne('#menu-toggle');
  const navigation = selectOne('#main-nav');

  toggleButton.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('is-open');
    toggleButton.setAttribute('aria-expanded', String(isOpen));
  });
}
