/** Безопасная работа с localStorage (в приватном режиме браузера он может быть недоступен). */

export function readFromStorage(key) {
  try {
    return window.localStorage.getItem(key);
  } catch (error) {
    return null;
  }
}

export function writeToStorage(key, value) {
  try {
    window.localStorage.setItem(key, value);
  } catch (error) {
    /* хранилище недоступно — настройка просто не сохранится */
  }
}
