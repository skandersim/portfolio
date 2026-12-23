/* утилиты */
export const $ = (sel, el = document) => el.querySelector(sel);
export const $$ = (sel, el = document) => [...el.querySelectorAll(sel)];

export function revealSequence(elements, start, step, duration, className) {
    elements.forEach((el, i) => {
        el.style.animationDelay = `${start + i * step}ms`;
        if (className) el.classList.add(className);
    });
    
    if (!elements.length) return start;
    return start + (elements.length - 1) * step + duration;
}