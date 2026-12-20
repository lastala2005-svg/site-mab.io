/**
 * Данные о специальностях (правила приёма 2026–2027, cmab.edu.kz).
 * Названия, квалификации, описания и профильные предметы хранятся в переводах
 * по ключам specialty.<id>.name / qualification / description / subjects.
 *
 * languageGroups:
 *   'kk-ru'    — обучение на казахском и русском языках;
 *   'kk-ru-en' — дополнительно есть группы с английским языком;
 *   null       — данные о языках не указаны.
 */
export const SPECIALTIES = [
  { id: 'accounting', code: '04110100', languageGroups: 'kk-ru-en' },
  { id: 'banking', code: '04120100', languageGroups: 'kk-ru' },
  { id: 'management', code: '04130100', languageGroups: 'kk-ru-en' },
  { id: 'marketing', code: '04140100', languageGroups: 'kk-ru-en' },
  { id: 'law', code: '04210100', languageGroups: 'kk-ru' },
  { id: 'software', code: '06130100', languageGroups: 'kk-ru-en' },
  { id: 'tourism', code: '10150100', languageGroups: 'kk-ru' },
  { id: 'translation', code: '02310100', languageGroups: 'kk-ru-en' },
  { id: 'logistics', code: '04130200', languageGroups: 'kk-ru' },
  { id: 'cosmetology', code: '10120200', languageGroups: 'kk-ru-en' },
  { id: 'design', code: '', languageGroups: null },
];

/** Какой ключ перевода показывать для каждого варианта языковых групп. */
export const LANGUAGE_GROUP_TRANSLATION_KEYS = {
  'kk-ru': 'specialties.languagesKkRu',
  'kk-ru-en': 'specialties.languagesKkRuEn',
};
