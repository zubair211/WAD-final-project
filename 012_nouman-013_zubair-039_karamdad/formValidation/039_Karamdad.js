// AgriAI individual form validation - Chapter 9 form events and DOM manipulation
(() => {
  const form = document.getElementById('consultationForm');
  if (!form) return;

  const message = document.getElementById('formMessage');
  const fields = ['fullName', 'email', 'phone', 'farmArea', 'crop'];
  const emailPattern = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
  const phonePattern = /^03[0-9]{9}$/;

  function showError(fieldName, errorText) {
    const wrapper = form.querySelector(`[data-field="${fieldName}"]`);
    const error = document.getElementById(`${fieldName}Error`);
    if (error) error.textContent = errorText;
    if (wrapper) {
      wrapper.classList.toggle('invalid', Boolean(errorText));
      wrapper.classList.toggle('valid', !errorText);
    }
    return !errorText;
  }

  function validateField(fieldName) {
    const field = document.getElementById(fieldName);
    const value = field ? field.value.trim() : '';
    let error = '';

    if (!value) error = 'This field is required.';
    else if (fieldName === 'fullName' && value.length < 3) error = 'Name must contain at least 3 characters.';
    else if (fieldName === 'email' && !emailPattern.test(value)) error = 'Enter a valid email address (example: name@example.com).';
    else if (fieldName === 'phone' && !phonePattern.test(value)) error = 'Enter a valid 11-digit Pakistani mobile number starting with 03.';
    else if (fieldName === 'farmArea') {
      const area = Number(value);
      if (!Number.isFinite(area) || area < 0.1 || area > 10000) error = 'Farm area must be between 0.1 and 10,000 acres.';
    }
    return showError(fieldName, error);
  }

  function validateRadio() {
    const selected = form.querySelector('input[name="farmingType"]:checked');
    return showError('farmingType', selected ? '' : 'Please select a farming method.');
  }

  function validateAgreement() {
    const checked = document.getElementById('agreement').checked;
    return showError('agreement', checked ? '' : 'Please confirm the information before submitting.');
  }

  // Focus, blur and change events improve feedback while the user completes the form.
  fields.forEach(fieldName => {
    const field = document.getElementById(fieldName);
    field.addEventListener('focus', () => {
      field.closest('.field-group').classList.add('focused');
    });
    field.addEventListener('blur', () => {
      field.closest('.field-group').classList.remove('focused');
      validateField(fieldName);
    });
    field.addEventListener('change', () => validateField(fieldName));
  });

  form.querySelectorAll('input[name="farmingType"]').forEach(radio => {
    radio.addEventListener('change', validateRadio);
  });
  document.getElementById('agreement').addEventListener('change', validateAgreement);

  form.addEventListener('submit', event => {
    event.preventDefault();
    const results = fields.map(validateField);
    results.push(validateRadio(), validateAgreement());
    const isValid = results.every(result => result === true);

    if (!isValid) {
      message.textContent = 'Please correct the highlighted fields and submit again.';
      message.className = 'form-message failure';
      alert('Form validation failed. Please check the highlighted fields.');
      const firstInvalid = form.querySelector('.invalid input, .invalid select');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    message.textContent = 'Your farm consultation request has been validated successfully!';
    message.className = 'form-message success';
    alert('Success! Your form passed client-side validation.');
    form.reset();
    form.querySelectorAll('.field-group').forEach(group => group.classList.remove('valid', 'invalid', 'focused'));
    form.querySelectorAll('.error-message').forEach(error => { error.textContent = ''; });
  });

  form.addEventListener('reset', () => {
    window.setTimeout(() => {
      message.textContent = '';
      message.className = 'form-message';
      form.querySelectorAll('.field-group').forEach(group => group.classList.remove('valid', 'invalid', 'focused'));
      form.querySelectorAll('.error-message').forEach(error => { error.textContent = ''; });
    }, 0);
  });
})();
