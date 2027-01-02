import { $, $$, revealSequence } from './utils.js';

let titleAnimationId = 0;
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

async function animateTitle(element, newTitle) {
    const animationId = ++titleAnimationId;

    while (element.textContent.length > 0) {
        if (animationId !== titleAnimationId) return;

        element.textContent = element.textContent.slice(0, -1);
        await delay(45);
    }

    for (const letter of newTitle) {
        if (animationId !== titleAnimationId) return;

        element.textContent += letter;
        await delay(75);
    };
};

function replayAnimation(element, className) {
    element.classList.remove(className);
    void element.offsetWidth;
    element.classList.add(className);
}

function animateWords(element, text) {
    const words = text.trim().split(/\s+/);
    const fragment = document.createDocumentFragment();

    words.forEach((word, index) => {
        const span = document.createElement('span');
        span.className = 'description-word';
        span.textContent = word;
        span.style.animationDelay = `${index * 35}ms`;

        fragment.append(span);

        if (index < words.length - 1) {
            fragment.append(document.createTextNode(' '));
        }
    });

    element.replaceChildren(fragment);
}

function initAboutReveal() {
    const about = $('#about');
    if (!about) return;

    const left = [
        $('.section-title', about),
        ...$$('.about-title__line', about),
        ...$$('.subheading', about),
    ];
    const right = [
        ...$$('.journey', about),
        ...$$('.about-card', about),
    ];

    [...left, ...right].forEach((el) => el.classList.add('reveal'));

    const observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        revealSequence(left, 0, 100, 400, 'slide-left');
        revealSequence(right, 0, 100, 400, 'slide-right');
        observer.disconnect();
    }, { threshold: 0.05 });

    observer.observe(about);
}

export function initAbout() {

    const about = $('#about');
    if (!about) return;

    initAboutReveal()

    const descriptionStage = $('#descriptionStage'),
        descriptionHead = $('#descriptionHead'),
        descriptionSubheading = $('#descriptionSubheading'),
        dots = $$('.path-card__dot')

    $$('.path-card').forEach((btn) => {
        btn.addEventListener('click', () => {
            const value = btn.dataset.value;

            dots.forEach(dot => {
                dot.classList.toggle('active', dot.dataset.value === value);
            });

            if (value === 'now') {
                descriptionStage.textContent = '1';
                animateTitle(descriptionHead, 'Сейчас');
                animateWords(descriptionSubheading,
                    `Изучаю вёрстку, интерфейсы и основы серверной разработки.
                    Новые знания стараюсь сразу закреплять в собственных 
                    учебных проектах, чтобы понимать не только теорию, 
                    но и сам процесс создания сайта.`
                );
                replayAnimation(descriptionStage, 'stage-enter');
            }
            else if (value === 'practice') {
                descriptionStage.textContent = '2';
                animateTitle(descriptionHead, 'Практика');
                animateWords(descriptionSubheading,
                    `Хочу постепенно перейти от учебных задач к сайтам и приложениям 
                    для реальных людей. Моя ближайшая цель — научиться разбирать 
                    требования, предлагать понятные решения и брать первые заказы.`
                );
                replayAnimation(descriptionStage, 'stage-enter');
            }
            else {
                descriptionStage.textContent = '3';
                animateTitle(descriptionHead, 'Дальше');
                animateWords(descriptionSubheading, 
                    `Стремлюсь вырасти в сильного full-stack-разработчика и глубоко 
                    понимать разные части веб-продукта. В долгосрочной перспективе 
                    хочу создать собственную IT-компанию.`
                );
                replayAnimation(descriptionStage, 'stage-enter');
            }
        })
    })
}
