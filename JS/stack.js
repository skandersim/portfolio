import { $, $$ } from './utils.js';

export function initStack() {
    const stack = $('#stack');
    if (!stack) return;

    const cards = $$('#stack .stack-card');

    function closeCards() {
        cards.forEach((card) => {
            card.classList.remove('is-open');

            const button = card.querySelector('.stack-card__toggle');
            if (button) {
                button.setAttribute('aria-expanded', 'false');
            }
        });
    }

    cards.forEach((card) => {
        const button = card.querySelector('.stack-card__toggle');
        const details = card.querySelector('.stack-card__detalies');

        if (!button || !details) return;

        button.addEventListener('click', () => {
            const shouldOpen = !card.classList.contains('is-open');

            closeCards();

            if (shouldOpen) {
                card.classList.add('is-open');
                button.setAttribute('aria-expanded', 'true');
            }
        });
    });

    document.addEventListener('click', (event) => {
        const openCard = stack.querySelector('.stack-card.is-open');

        if (openCard && !openCard.contains(event.target)) {
            closeCards();
        }
    });
}