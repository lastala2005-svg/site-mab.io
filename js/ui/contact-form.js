/** Форма обратной связи: связывает DOM с логикой проверки (services/contact-form-validation.js). */

import { isContactFormValid } from '../services/contact-form-validation.js';
import { selectOne } from '../utils/dom.js';

/** Показывает сообщение; текст подставит applyTranslations (в том числе при смене языка). */
function showFormMessage(messageElement, translationKey, isSuccess) {
  messageElement.dataset.i18n = translationKey;
  messageElement.className = isSuccess ? 'form-message form-message--success' : 'form-message form-message--error';
}

/** @param {() => void} refreshTranslations - перерисовать тексты страницы. */
export function initContactForm(refreshTranslations) {
  const form = selectOne('#contact-form');
  if (!form) return; // не страница «Контакты»

  const messageElement = selectOne('#form-message');

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const formValues = {
      name: form.elements.namedItem('name').value,
      email: form.elements.namedItem('email').value,
      message: form.elements.namedItem('message').value,
    };
    const isValid = isContactFormValid(formValues);

    showFormMessage(messageElement, isValid ? 'contacts.form.success' : 'contacts.form.error', isValid);
    refreshTranslations();
    if (isValid) form.reset();
  });
}
