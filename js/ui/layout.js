/**
 * Общий каркас страниц: шапка, меню, подвал, баннер вопросов и кнопка WhatsApp.
 * Строится из конфигурации, поэтому шапку и подвал не нужно копировать в каждую страницу.
 */

import {
  PAGES,
  CONTACT_INFO,
  SOCIAL_LINKS,
  SUPPORTED_LANGUAGES,
  LANGUAGE_BUTTON_LABELS,
} from '../config/site-config.js';
import { createElement, selectOne } from '../utils/dom.js';
import { createSvgIcon } from './icon.js';

/* ---------- Шапка ---------- */

function createLogo() {
  const logoLink = createElement('a', { className: 'logo', attributes: { href: 'index.html' } });

  const logoMark = createElement('span', { className: 'logo__mark' });
  logoMark.append(createSvgIcon('logo'));

  const logoTitles = createElement('span');
  logoTitles.append(
    createElement('b', { className: 'logo__title', i18nKey: 'site.name' }),
    createElement('small', { className: 'logo__subtitle', i18nKey: 'site.subtitle' }),
  );

  logoLink.append(logoMark, logoTitles);
  return logoLink;
}

function createLanguageSwitcher() {
  const switcher = createElement('div', { className: 'language-switcher' });
  SUPPORTED_LANGUAGES.forEach((language) => {
    switcher.append(
      createElement('button', {
        className: 'language-switcher__button',
        text: LANGUAGE_BUTTON_LABELS[language],
        attributes: { type: 'button', 'data-language': language },
      }),
    );
  });
  return switcher;
}

function createMenuToggleButton() {
  return createElement('button', {
    className: 'menu-toggle',
    text: '☰',
    attributes: { id: 'menu-toggle', type: 'button', 'aria-label': 'Menu', 'aria-controls': 'main-nav', 'aria-expanded': 'false' },
  });
}

function createMainNavigation(currentPageId) {
  const navigation = createElement('nav', { className: 'main-nav', attributes: { id: 'main-nav' } });
  const list = createElement('ul', { className: 'main-nav__list' });

  PAGES.forEach((page) => {
    const link = createElement('a', {
      className: page.id === currentPageId ? 'main-nav__link is-active' : 'main-nav__link',
      i18nKey: page.titleKey,
      attributes: { href: page.fileName },
    });
    const item = createElement('li');
    item.append(link);
    list.append(item);
  });

  navigation.append(list);
  return navigation;
}

export function renderSiteHeader(currentPageId) {
  const header = selectOne('#site-header');
  const inner = createElement('div', { className: 'site-header__inner' });
  inner.append(createLogo(), createLanguageSwitcher(), createMenuToggleButton(), createMainNavigation(currentPageId));
  header.append(inner);
}

/* ---------- Подвал и плавающие элементы ---------- */

function createQuestionBanner() {
  const wrapper = createElement('aside', { className: 'question-banner-wrapper', attributes: { 'aria-label': 'Question banner' } });
  const link = createElement('a', { className: 'question-banner', attributes: { href: 'contacts.html' } });
  link.append(createElement('span', { i18nKey: 'banner.askQuestions' }), createSvgIcon('send'));
  wrapper.append(link);
  return wrapper;
}

function createWhatsappButton() {
  const button = createElement('a', {
    className: 'whatsapp-button',
    attributes: { href: CONTACT_INFO.whatsappUrl, target: '_blank', rel: 'noopener', 'aria-label': 'WhatsApp' },
  });
  button.append(createSvgIcon('whatsapp'));
  return button;
}

function createSocialLinks() {
  const container = createElement('div', { className: 'social-links' });
  container.append(createElement('b', { i18nKey: 'footer.social' }));

  SOCIAL_LINKS.forEach((socialLink) => {
    const link = createElement('a', {
      attributes: { href: socialLink.url, target: '_blank', rel: 'noopener' },
    });
    link.append(createSvgIcon(socialLink.id), document.createTextNode(socialLink.label));
    container.append(link);
  });

  return container;
}

function createFooter() {
  const footer = createElement('footer', { className: 'site-footer' });
  footer.append(createSocialLinks(), createElement('div', { i18nKey: 'footer.copyright' }));
  return footer;
}

export function renderSiteFooter() {
  selectOne('#site-footer').append(createQuestionBanner(), createWhatsappButton(), createFooter());
}
