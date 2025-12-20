import '../css/styles.css';

const STORAGE_KEY = 'feedback-form-state';

/* 1. Обʼєкт поза функціями */
const formData = {
  email: '',
  message: '',
};

const formEl = document.querySelector('.feedback-form');

/* 2. Заповнення форми з localStorage при завантаженні */
const savedData = localStorage.getItem(STORAGE_KEY);

if (savedData) {
  const parsedData = JSON.parse(savedData);

  formData.email = parsedData.email || '';
  formData.message = parsedData.message || '';

  formEl.elements.email.value = formData.email;
  formEl.elements.message.value = formData.message;
}

/* 3. Делегування input */
formEl.addEventListener('input', event => {
  const { name, value } = event.target;

  if (!name) return;

  formData[name] = value.trim();

  localStorage.setItem(STORAGE_KEY, JSON.stringify(formData));
});

/* 4. Submit */
formEl.addEventListener('submit', event => {
  event.preventDefault();

  if (!formData.email || !formData.message) {
    alert('Fill please all fields');
    return;
  }

  console.log(formData);

  localStorage.removeItem(STORAGE_KEY);

  formData.email = '';
  formData.message = '';

  formEl.reset();
});