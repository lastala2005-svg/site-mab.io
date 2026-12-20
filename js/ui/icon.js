/** Создание SVG-иконок из данных data/icons.js. */

import { ICONS } from '../data/icons.js';

const SVG_NAMESPACE = 'http://www.w3.org/2000/svg';

export function createSvgIcon(iconName) {
  const { viewBox, markup } = ICONS[iconName];
  const svg = document.createElementNS(SVG_NAMESPACE, 'svg');
  svg.setAttribute('viewBox', viewBox);
  svg.setAttribute('aria-hidden', 'true');
  svg.innerHTML = markup;
  return svg;
}
