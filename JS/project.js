import { $, $$ } from './utils.js';
import { projects } from './dataProjects.js';

function createProjectMarkup(project, index) {
    const number = String(index + 1).padStart(2, '0');
    const activeClass = index === 0 ? ' is-active' : '';

    const detailsMarkup = project.details.map(({ title, text }) =>  `
        <div class="project-detail">
            <span class="project-detail__label">${title}</span>
            <p class="project-detail__text">${text}</p>
        </div>
    `).join('');

    const stackMarkup = project.stack.map(item => `
        <span class="project-stack__item">${item}</span>
    `).join('');

    return `
        <article class="project-slide${activeClass}" data-index="${index}">
            <div class="project-grid">
                <div class="project-info">
                    <p class="project-eyebrow">
                        DEMO / ${number} · ${project.type}
                    </p>

                    <h2 class="project-title">${project.title}</h2>
                    <p class="project-subtitle">${project.subtitle}</p>

                    <div class="project-details">
                        ${detailsMarkup}
                    </div>

                    <div class="project-stack">
                        ${stackMarkup}
                    </div>
                    
                    <div class="project-links">
                        <a href="${project.demoUrl}" class="links-btn demo-btn">
                            <span class="project-link__icon">
                                <svg class="project-link__svg" viewBox="0 0 24 24" fill="none"
                                    stroke="currentColor" stroke-width="1.7" stroke-linecap="round"
                                    stroke-linejoin="round" aria-hidden="true">
                                    <circle cx="12" cy="12" r="9"></circle>
                                    <path d="M3 12h18"></path>
                                    <path d="M12 3a14 14 0 0 1 0 18"></path>
                                    <path d="M12 3a14 14 0 0 0 0 18"></path>
                                    <path d="M5.5 6.5h13"></path>
                                    <path d="M5.5 17.5h13"></path>
                                </svg>
                            </span>
                            <span>Открыть сайт</span>
                        </a>
                        <a href="${project.repoUrl}" class="links-btn github-btn">
                            <span class="project-link__icon">
                                <svg class="project-link__svg" viewBox="0 0 24 24" fill="currentColor"
                                    aria-hidden="true">
                                    <path 
                                        d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4
                                        -1.4-.5-1.4-1.3-1.8-1.3-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 
                                        1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 
                                        1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 
                                        3.3-1.2 3.3-1.2.7 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 
                                        5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3z">
                                    </path>
                                </svg>
                            </span>
                            Открыть код
                        </a>
                    </div>
                </div>

                <div class="project-visual">
                    <div class="project-laptop">
                        <div class="project-laptop__screen">
                            <div class="project-laptop__bar">
                                <span class="project-laptop__dots" aria-hidden="true">● ● ●</span>
                                <span>${project.slug}</span>
                            </div>

                            <div class="project-preview">
                                <img
                                    class="project-preview__image"
                                    src="${project.preview}"
                                    alt="${project.previewAlt}"
                                >

                                <iframe
                                    class="project-preview__frame"
                                    src="${project.demoUrl}"
                                    title="${project.title} — демо"
                                    loading="eager"
                                ></iframe>

                                <div class="project-preview__loader">
                                    Запускаем демо…
                                </div>
                            </div>
                        </div>

                        <div class="project-laptop__base" aria-hidden="true"></div>
                    </div>

                    <p class="project-visual__caption">
                        DEMO / ПРОКРУТИ ВНУТРИ ЭКРАНА ↕
                    </p>
                </div>
            </div>
        </article>
    `;
};

export function initProjects() {
    const projectsTrack = $('#projectsTrack');
    const buttons = $$('.project-arrow');
    if (!buttons.length || !projectsTrack) return;

    initProjectsScroll();

    const projectsHTML = projects.map((project, index) => createProjectMarkup(project, index)).join('');
    projectsTrack.innerHTML = projectsHTML;
    initProjectDemos();

    const projectSlides = $$('.project-slide');
    const projectsDots = $('#projectsDots');

    projectSlides.forEach((slide, index) => {
        const dot = document.createElement('button');
        dot.classList.add('project-dot');
        dot.type = 'button';
        dot.dataset.index = index;

        if (index === 0) {
            dot.classList.add('is-active');
        }

        projectsDots.append(dot);
    });

    let currentIndex = 0;
    const dots = $$('.project-dot');

    function goToProject(index) {
        currentIndex = (index + projectSlides.length) % projectSlides.length
        const currentProject = projectSlides[currentIndex];
        const currentDot = dots[currentIndex];

        projectSlides.forEach(slide => slide.classList.remove('is-active'));
        currentProject.classList.add('is-active');

        dots.forEach(dot => dot.classList.remove('is-active'));
        currentDot.classList.add('is-active');

        projectsTrack.style.transform = `translateX(-${currentIndex * 100}%)`;
    }

    buttons.forEach((btn) => {
        btn.addEventListener('click', () => {
            const value = btn.dataset.value;

            if (value === 'next') { goToProject(currentIndex + 1) }
            else { goToProject(currentIndex - 1) }
        })
    })

    dots.forEach((dot) => {
        dot.addEventListener('click', () => {
            const index = Number(dot.dataset.index);

            goToProject(index);
        })
    })

    goToProject(0);
};

function initProjectsScroll() {
    const section = $('#projects');
    const inner = $('.projects__inner');

    if (!section || !inner) return;

    function updateProgress() {
        const progress = (window.innerHeight - section.getBoundingClientRect().top) / (window.innerHeight * 0.7);
        const p = Math.min(1, Math.max(0, progress));

        inner.style.setProperty('--p', p * p * (3 - 2 * p));
    }

    window.addEventListener('scroll', () => {
        updateProgress();
    });

    window.addEventListener('resize', () => {
        updateProgress();
    });

    updateProgress();
}

function initProjectDemos() {
    const DEMO_WIDTH = 768;
    const smallScreen = window.matchMedia('(max-width: 1024px)');

    const observer = new ResizeObserver((entries) => {
        entries.forEach(({ target }) => {
            const width = target.clientWidth;
            if (!width) return;

            const scale = smallScreen.matches ? Math.min(1, width / DEMO_WIDTH) : 1;
            target.style.setProperty('--demo-scale', scale);
        });
    });

    document.querySelectorAll('.project-preview').forEach((el) => observer.observe(el));
}
