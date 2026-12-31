import { $, $$} from './utils.js';

export function navigation() {

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;

            navLinks.forEach((link) => {
                link.classList.remove('active');
            })

            const activeLink = navLinks.find((link) => link.getAttribute('href') === '#' + entry.target.id);
            if (activeLink) activeLink.classList.add('active');
        })
    }, {threshold: 0.5})

    const navLinks = $$('.navigation a');
    navLinks.forEach((link) => {
        const href = link.getAttribute('href');
        const section = $(href);

        observer.observe(section);
    });
}