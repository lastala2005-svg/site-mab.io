/*
 * Обычный (не модульный) скрипт. Браузеры блокируют ES-модули при открытии
 * страницы двойным кликом (адрес file://). Если сайт открыт так, показываем подсказку.
 */
if (window.location.protocol === 'file:') {
  document.addEventListener('DOMContentLoaded', function () {
    var warning = document.createElement('p');
    warning.className = 'file-protocol-warning';
    warning.textContent =
      'Сайт нужно открывать через локальный сервер (например, расширение Live Server в VS Code ' +
      'или команда «python -m http.server»). Подробности в файле README.md.';
    document.body.insertBefore(warning, document.body.firstChild);
  });
}
