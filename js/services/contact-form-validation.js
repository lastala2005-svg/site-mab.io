/** Проверка полей формы обратной связи. Чистая логика без DOM — легко тестировать. */

const MIN_NAME_LENGTH = 2;
const MIN_MESSAGE_LENGTH = 5;
const EMAIL_PATTERN = /^\S+@\S+\.\S+$/;

/**
 * @param {{name: string, email: string, message: string}} formValues
 * @returns {boolean} true, если все поля заполнены корректно.
 */
export function isContactFormValid({ name, email, message }) {
  return (
    name.trim().length >= MIN_NAME_LENGTH &&
    EMAIL_PATTERN.test(email.trim()) &&
    message.trim().length >= MIN_MESSAGE_LENGTH
  );
}
