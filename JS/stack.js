import { $, $$, revealSequence } from './utils.js';

function initStackReveal() {
    const stack = $('#stack');
    if (!stack) return;

    const left = [
        $('.stack-cards__head'),
        ...$$('.stack-card'),
        $('.stack-cards__footer'),
    ];
    const right = [
        $('.section-title', stack),
        ...$$('.hero-title__line', stack),
        $('.subheading', stack),
        $('.stack-sign'),
        $('.stydy__and__practice'),
    ];

    [...left, ...right].forEach((el) => el.classList.add('reveal'));

    const observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;

        revealSequence(left, 0, 100, 400, 'slide-left');
        revealSequence(right, 0, 100, 400, 'slide-right');
        observer.disconnect();
    }, { threshold: 0.5 });

    observer.observe(stack);

}

export function initStack() {
    const stack = $('#stack');
    if (!stack) return;

    initStackReveal()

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