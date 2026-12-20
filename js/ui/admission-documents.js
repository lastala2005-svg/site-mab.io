/** Список документов для поступления (массив строк из переводов). */

import { translate } from '../services/translation-service.js';
import { createElement, clearElement } from '../utils/dom.js';

export function renderAdmissionDocuments(container, language) {
  clearElement(container);
  translate('applicants.documents', language).forEach((documentName) => {
    container.append(createElement('li', { text: documentName }));
  });
}
