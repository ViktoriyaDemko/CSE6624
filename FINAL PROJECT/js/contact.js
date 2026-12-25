'use strict';

const contactForm = document.getElementById('contactForm');

// Load the EmailJS library (this HTML page has no script line for it)
const emailScript = document.createElement('script');
emailScript.src = 'https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js';
document.head.appendChild(emailScript);

function getValue(id) {
    return document.getElementById(id).value.trim();
}

function showResult(text, type) {
    const result = document.getElementById('formResult');
    result.textContent = text;
    result.className = 'form-result ' + type;
}

// Shows or clears the error under one field
function checkField(id, isValid, errorText) {
    document.getElementById(id).setAttribute('aria-invalid', !isValid);
    document.getElementById(id + 'Error').textContent = isValid ? '' : errorText;
    return isValid;
}

function validateForm() {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const checks = [
        checkField('name', getValue('name').length >= 2, 'Please enter at least 2 characters.'),
        checkField('email', emailPattern.test(getValue('email')), 'Please enter a valid email address.'),
        checkField('subject', getValue('subject') !== '', 'Please choose a subject.'),
        checkField('message', getValue('message').length >= 10, 'Your message must contain at least 10 characters.')
    ];

    return !checks.includes(false);
}

function onSubmit(event) {
    event.preventDefault();

    if (!validateForm()) {
        showResult('Please correct the errors above.', 'error');
        contactForm.querySelector('[aria-invalid="true"]').focus();
        return;
    }

    if (!window.emailjs) {
        showResult('The email service is not loaded. Check your internet and reload.', 'error');
        return;
    }

    const button = contactForm.querySelector('button[type="submit"]');
    const subject = document.getElementById('subject');

    // these names match {{...}} in the EmailJS template
    const params = {
        from_name: getValue('name'),
        from_email: getValue('email'),
        subject: subject.options[subject.selectedIndex].text,
        message: getValue('message')
    };

    button.disabled = true;
    showResult('Sending your message...', '');

    emailjs.send('service_01tle2r', 'template_rkgtukj', params, { publicKey: 'hCsVkEZx-3ln1L2B5' })
        .then(function () {
            showResult('Thank you, ' + params.from_name + '! Your message was sent.', 'success');
            contactForm.reset();
        })
        .catch(function (error) {
            console.error('EmailJS error:', error);
            showResult('Failed to send your message. Please try again.', 'error');
        })
        .finally(function () {
            button.disabled = false;
        });
}

if (contactForm) {
    contactForm.addEventListener('submit', onSubmit);
}