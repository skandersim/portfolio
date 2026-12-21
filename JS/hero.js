import { $, $$ } from './utils.js';

export function initHero() {
    const hero = $('#hero');
    if (!hero) return;

    renderTitle();
    renderSubheading();
    renderButton();

    const frontCard = $('#frontCard'),
        rearCard = $('#rearCard'),
        cardTitle = $('#cardTitle'),
        heroCardHead = $('#heroCardHead'),
        titleLines = $$("#cardTitle span", hero),
        heroLayerNote = $('#heroLayerNote');

    const buttons = $$('.card-btn', hero);
    const linesStructure = ["Порядок", "задаёт", "смысл."];
    const linesVisual = ["Форма", "поддерживает", "идею."];
    const linesLogic = ["Действие", "меняет", "интерфейс."];

    if (!frontCard || !heroCardHead || !cardTitle || ! heroLayerNote || !buttons.length || !titleLines.length) return;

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

function renderTitle() {
    $$('.hero-title__line').forEach((line, i) => {
        line.style.animationDelay = i * 100 + 'ms';
    });
}

function renderSubheading() {
    $$('.subheading').forEach((line) => {
        const Linelist = line.textContent.trim().split(/\s+/);
        line.textContent = '';
        Linelist.forEach((word, i) => {
            const span = document.createElement('span');
            const space = document.createTextNode(' ');
            span.textContent = word;
            span.classList.add('subheading__word');
            span.style.animationDelay = `${i * 15}ms`;
            line.appendChild(span);
            if (i < Linelist.length - 1) {
                line.appendChild(space);
            }
        });
    });
}

function renderButton() {
    $$('.hero-actions .btn').forEach((btn, i) => {
        btn.style.animationDelay = Number((500 + i * 35).toFixed(2)) + 'ms';
    });
}
