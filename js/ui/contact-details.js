/** Контактные данные на странице «Контакты» берутся из config/site-config.js. */

import { CONTACT_INFO, SOCIAL_LINKS } from '../config/site-config.js';
import { createElement, selectOne } from '../utils/dom.js';

function createExternalLink(label, url) {
  return createElement('a', { text: label, attributes: { href: url, target: '_blank', rel: 'noopener' } });
}

/** Вставляет ссылки через запятую либо с переносом строки. */
function appendWithSeparators(container, elements, separatorFactory) {
  elements.forEach((element, index) => {
    if (index > 0) container.append(separatorFactory());
    container.append(element);
  });
}

export function renderContactDetails() {
  const phonesContainer = selectOne('#contact-phones');
  if (!phonesContainer) return; // не страница «Контакты»

  const phoneLinks = CONTACT_INFO.phones.map((phone) =>
    createElement('a', { text: phone.label, attributes: { href: phone.url } }),
  );
  appendWithSeparators(phonesContainer, phoneLinks, () => createElement('br'));

  selectOne('#contact-email').append(
    createElement('a', { text: CONTACT_INFO.email, attributes: { href: `mailto:${CONTACT_INFO.email}` } }),
  );

  const linksContainer = selectOne('#contact-links');
  linksContainer.append(createExternalLink(CONTACT_INFO.officialSite.label, CONTACT_INFO.officialSite.url), createElement('br'));
  const socialLinks = SOCIAL_LINKS.map((socialLink) => createExternalLink(socialLink.label, socialLink.url));
  appendWithSeparators(linksContainer, socialLinks, () => document.createTextNode(', '));
}
