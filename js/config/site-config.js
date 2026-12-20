/**
 * Конфигурация сайта: настройки приложения, список страниц, контакты.
 * Здесь нет текстов интерфейса (они в data/translations) и нет логики.
 */

export const DEFAULT_LANGUAGE = 'ru';
export const SUPPORTED_LANGUAGES = ['ru', 'kk'];
export const LANGUAGE_STORAGE_KEY = 'mab-site-language';

/** Сколько последних новостей показывать на главной странице. */
export const LATEST_NEWS_COUNT = 3;

/** Подписи кнопок переключателя языка. */
export const LANGUAGE_BUTTON_LABELS = { ru: 'RU', kk: 'ҚАЗ' };

/** Страницы сайта. titleKey — ключ перевода для названия в меню и заголовка вкладки. */
export const PAGES = [
  { id: 'home', fileName: 'index.html', titleKey: 'nav.home' },
  { id: 'about', fileName: 'about.html', titleKey: 'nav.about' },
  { id: 'specialties', fileName: 'specialties.html', titleKey: 'nav.specialties' },
  { id: 'applicants', fileName: 'applicants.html', titleKey: 'nav.applicants' },
  { id: 'students', fileName: 'students.html', titleKey: 'nav.students' },
  { id: 'news', fileName: 'news.html', titleKey: 'nav.news' },
  { id: 'contacts', fileName: 'contacts.html', titleKey: 'nav.contacts' },
];

export const CONTACT_INFO = {
  phones: [
    { label: '+7 707 846 45 06', url: 'tel:+77078464506' },
    { label: '+7 707 846 44 27', url: 'tel:+77078464427' },
  ],
  email: 'collegemab@yandex.kz',
  officialSite: { label: 'cmab.edu.kz', url: 'https://cmab.edu.kz/' },
  whatsappUrl: 'https://wa.me/77078464427',
};

export const SOCIAL_LINKS = [
  { id: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/collegemab' },
  { id: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/college_mab' },
  { id: 'tiktok', label: 'TikTok', url: 'https://www.tiktok.com/@college_mab' },
];
