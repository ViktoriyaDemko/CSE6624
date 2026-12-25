'use strict';

// 1. FAQ ACCORDION: only one answer is open at a time
function setFaq(button, isOpen) {
    button.setAttribute('aria-expanded', isOpen);
    button.classList.toggle('collapsed', !isOpen);

    const panel = document.getElementById(button.getAttribute('aria-controls'));
    if (panel) panel.hidden = !isOpen;
}

const faqButtons = document.querySelectorAll('.faq-button');

faqButtons.forEach(clicked => {
    clicked.addEventListener('click', () => {
        const wasOpen = clicked.getAttribute('aria-expanded') === 'true';

        faqButtons.forEach(button => setFaq(button, false));
        setFaq(clicked, !wasOpen);
    });
});

showOpenStatus();
