/**
 * js/validation.js
 * Client-side Form Validation Helpers
 */

window.Validator = {
  isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || '').trim());
  },

  isValidPhone(phone) {
    const digits = String(phone || '').replace(/\D/g, '');
    return digits.length >= 10 && digits.length <= 13;
  },

  isStrongPassword(password) {
    return String(password || '').length >= 6;
  },

  isRequired(value) {
    return String(value ?? '').trim().length > 0;
  },

  isPositiveNumber(value) {
    const n = Number(value);
    return !Number.isNaN(n) && n > 0;
  },

  setFieldError(inputEl, message) {
    if (!inputEl) return;
    inputEl.classList.add('is-invalid');
    let feedback = inputEl.parentElement.querySelector('.invalid-feedback');
    if (!feedback) {
      feedback = document.createElement('div');
      feedback.className = 'invalid-feedback';
      inputEl.parentElement.appendChild(feedback);
    }
    feedback.textContent = message;
  },

  clearErrors(formEl) {
    if (!formEl) return;
    formEl.querySelectorAll('.is-invalid').forEach((el) => el.classList.remove('is-invalid'));
  }
};
