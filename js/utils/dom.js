/** Небольшие помощники для работы с DOM. */

export function selectOne(selector, root = document) {
  return root.querySelector(selector);
}

export function selectAll(selector, root = document) {
  return [...root.querySelectorAll(selector)];
}

/**
 * Создаёт элемент.
 * @param {string} tagName - имя тега.
 * @param {object} [options]
 * @param {string} [options.className] - CSS-класс.
 * @param {string} [options.text] - готовый текст (без перевода).
 * @param {string} [options.i18nKey] - ключ перевода (будет подставлен в applyTranslations).
 * @param {object} [options.attributes] - атрибуты: { href: '...', target: '_blank' }.
 */
export function createElement(tagName, { className, text, i18nKey, attributes = {} } = {}) {
  const element = document.createElement(tagName);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  if (i18nKey) element.dataset.i18n = i18nKey;
  Object.entries(attributes).forEach(([name, value]) => element.setAttribute(name, value));
  return element;
}

/** Удаляет все дочерние элементы. */
export function clearElement(element) {
  element.replaceChildren();
}
