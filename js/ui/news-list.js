/** Отображение новостей на основе data/news.js. */

import { NEWS_ITEMS } from '../data/news.js';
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

export function renderNewsList(container, language) {
  clearElement(container);
  NEWS_ITEMS.forEach((newsItem) => container.append(createNewsItem(newsItem, language)));
}
