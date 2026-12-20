/** Отображение новостей на основе data/news.js. */

import { NEWS_ITEMS } from '../data/news.js';
import { LATEST_NEWS_COUNT } from '../config/site-config.js';
import { translate, hasTranslation } from '../services/translation-service.js';
import { createElement, clearElement } from '../utils/dom.js';

function createNewsItem(newsItem, language) {
  const element = createElement('div', { className: 'news-item' });
  element.append(createElement('h3', { text: translate(`news.${newsItem.id}.title`, language) }));

  const textKey = `news.${newsItem.id}.text`;
  if (hasTranslation(textKey, language)) {
    element.append(createElement('p', { text: translate(textKey, language) }));
  }
  return element;
}

function renderNewsItems(container, language, newsItems) {
  clearElement(container);
  newsItems.forEach((newsItem) => container.append(createNewsItem(newsItem, language)));
}

/** Полный список новостей (страница «Новости»). */
export function renderNewsList(container, language) {
  renderNewsItems(container, language, NEWS_ITEMS);
}

/** Несколько последних новостей (главная страница). */
export function renderLatestNews(container, language) {
  renderNewsItems(container, language, NEWS_ITEMS.slice(0, LATEST_NEWS_COUNT));
}
