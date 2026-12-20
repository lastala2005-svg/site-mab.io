/**
 * Проверка целостности проекта (запуск: node tools/check-project.js).
 *  1. В ru.js и kk.js одинаковые наборы ключей.
 *  2. Все ключи data-i18n из HTML-страниц и ключи из data/* есть в переводах.
 *  3. Все import в модулях указывают на существующие файлы и экспорты.
 */
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const problems = [];

/* ---------- 1. Одинаковые ключи в переводах ---------- */
const { ruTranslations } = await import(pathToFileURL(join(projectRoot, 'js/data/translations/ru.js')));
const { kkTranslations } = await import(pathToFileURL(join(projectRoot, 'js/data/translations/kk.js')));
const ruKeys = new Set(Object.keys(ruTranslations));
const kkKeys = new Set(Object.keys(kkTranslations));
ruKeys.forEach((key) => { if (!kkKeys.has(key)) problems.push(`Нет в kk.js: ${key}`); });
kkKeys.forEach((key) => { if (!ruKeys.has(key)) problems.push(`Нет в ru.js: ${key}`); });

/* ---------- 2. Используемые ключи существуют ---------- */
const requiredKeys = new Set();
readdirSync(projectRoot).filter((name) => name.endsWith('.html')).forEach((name) => {
  const html = readFileSync(join(projectRoot, name), 'utf8');
  for (const match of html.matchAll(/data-i18n="([^"]+)"/g)) requiredKeys.add(match[1]);
});
const { SPECIALTIES } = await import(pathToFileURL(join(projectRoot, 'js/data/specialties.js')));
const { NEWS_ITEMS } = await import(pathToFileURL(join(projectRoot, 'js/data/news.js')));
const { PAGES } = await import(pathToFileURL(join(projectRoot, 'js/config/site-config.js')));
SPECIALTIES.forEach(({ id }) => { requiredKeys.add(`specialty.${id}.name`); requiredKeys.add(`specialty.${id}.qualification`); });
NEWS_ITEMS.forEach(({ id }) => requiredKeys.add(`news.${id}.title`));
PAGES.forEach((page) => requiredKeys.add(page.titleKey));
['site.name', 'site.subtitle', 'site.title', 'footer.social', 'footer.copyright', 'banner.askQuestions', 'applicants.documents',
  'contacts.form.error', 'contacts.form.success'].forEach((key) => requiredKeys.add(key));
requiredKeys.forEach((key) => { if (!ruKeys.has(key)) problems.push(`Ключ используется, но не переведён: ${key}`); });

/* ---------- 3. Импорты модулей ---------- */
function listJavaScriptFiles(directory) {
  return readdirSync(directory).flatMap((name) => {
    const path = join(directory, name);
    if (statSync(path).isDirectory()) return listJavaScriptFiles(path);
    return name.endsWith('.js') ? [path] : [];
  });
}
listJavaScriptFiles(join(projectRoot, 'js')).forEach((file) => {
  const source = readFileSync(file, 'utf8');
  for (const match of source.matchAll(/import\s*\{([^}]+)\}\s*from\s*'(\.[^']+)'/g)) {
    const target = resolve(dirname(file), match[2]);
    if (!existsSync(target)) { problems.push(`${file}: нет файла ${match[2]}`); continue; }
    const targetSource = readFileSync(target, 'utf8');
    match[1].split(',').map((name) => name.trim()).filter(Boolean).forEach((name) => {
      if (!new RegExp(`export\\s+(const|function|let)\\s+${name}\\b`).test(targetSource)) {
        problems.push(`${file}: в ${match[2]} нет экспорта ${name}`);
      }
    });
  }
});

if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log(`OK: ${ruKeys.size} ключей перевода, ${requiredKeys.size} используемых ключей, импорты корректны.`);
