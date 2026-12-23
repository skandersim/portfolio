import { $, $$, revealSequence } from './utils.js';

export function initHero() {
    const hero = $('#hero');
    if (!hero) return;

    revealSequence($$('.hero-title__line', hero), 0, 100, 600);
    revealSequence([$('.rear-card__wrapper', hero), $('.front-card__wrapper', hero)], 0, 120, 600);
    revealSequence(splitWords($('.subheading', hero)), 250, 15, 400);
    revealSequence($$('.hero-actions .btn', hero), 600, 60, 600);
    revealSequence($$('.card__sign', hero), 600, 50, 500);
    revealSequence($$('.scroll', hero), 800, 0, 600);

    const frontCard = $('#frontCard'),
        rearCard = $('#rearCard'),
        cardTitle = $('#cardTitle'),
        heroCardHead = $('#heroCardHead'),
        titleLines = $$('#cardTitle span', hero),
        heroLayerNote = $('#heroLayerNote');

    const buttons = $$('.card-btn', hero);
    const linesStructure = ['Порядок', 'задаёт', 'смысл.'];
    const linesVisual = ['Форма', 'поддерживает', 'идею.'];
    const linesLogic = ['Действие', 'меняет', 'интерфейс.'];

    if (!frontCard || !heroCardHead || !cardTitle || !heroLayerNote || !buttons.length || !titleLines.length) return;

    buttons.forEach((btn) => {
        btn.addEventListener('click', () => {
            frontCard.dataset.layer = btn.dataset.value;
            rearCard.dataset.layer = btn.dataset.value;

            if (btn.dataset.value === 'structure') {
                heroCardHead.textContent = 'структура';
                updateTitle(linesStructure);
                buttons.forEach((button) => button.classList.remove('active'));
                btn.classList.add('active');
                heroLayerNote.classList.remove('is-revealing');
                heroLayerNote.textContent = 'Собираю каркас страницы: что за чем идёт и как связано.';
                void heroLayerNote.offsetWidth;
                heroLayerNote.classList.add('is-revealing');
            }
            else if (btn.dataset.value === 'visual') {
                heroCardHead.textContent = 'визуал';
                updateTitle(linesVisual);
                buttons.forEach((button) => button.classList.remove('active'));
                btn.classList.add('active');
                heroLayerNote.classList.remove('is-revealing');
                heroLayerNote.textContent = 'Пробую композицию, типографику и движение элементов.';
                void heroLayerNote.offsetWidth;
                heroLayerNote.classList.add('is-revealing');
            }
            else if (btn.dataset.value === 'logic') {
                heroCardHead.textContent = 'логика';
                updateTitle(linesLogic);
                buttons.forEach((button) => button.classList.remove('active'));
                btn.classList.add('active');
                heroLayerNote.classList.remove('is-revealing');
                heroLayerNote.textContent = 'Изучаю, как реакции пользователя связываются с логикой сайта.';
                void heroLayerNote.offsetWidth;
                heroLayerNote.classList.add('is-revealing');
            }
            titleLines.forEach((span, index) => {
                span.style.setProperty('--word-index', index);
            });

            function updateTitle(lines) {
                cardTitle.classList.remove('is-revealing');
                titleLines.forEach((span, index) => {
                    span.textContent = lines[index];
                });

                void cardTitle.offsetWidth;
                cardTitle.classList.add('is-revealing');
            }
        });
    });
}

function splitWords(el) {
    const words = el.textContent.trim().split(/\s+/);
    el.textContent = '';
    return words.map((word, i) => {
        const span = document.createElement('span');
        span.textContent = word;
        span.classList.add('subheading__word');
        el.appendChild(span);
        if (i < words.length - 1) el.appendChild(document.createTextNode(' '));
        return span;
    });
}