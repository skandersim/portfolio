import { $, $$ } from './utils.js';

const COPY_ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"></rect><path d="M5 15V5a2 2 0 0 1 2-2h10"></path></svg>`;

const CHECK_ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 4 4 10-10"></path></svg>`;

function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
        return navigator.clipboard.writeText(text);
    }

    const field = document.createElement("textarea");
    field.value = text;
    field.setAttribute("readonly", "");
    field.style.position = "fixed";
    field.style.opacity = "0";
    document.body.appendChild(field);
    field.select();

    const ok = document.execCommand("copy");
    field.remove();

    return ok ? Promise.resolve() : Promise.reject(new Error("copy failed"));
}

export function initContacts() {
    $$(".contact-copy").forEach((button) => {
        button.addEventListener("click", async (event) => {
            event.preventDefault();

            try {
                await copyText(button.dataset.copy);
                button.innerHTML = CHECK_ICON;
                button.classList.add("is-copied");
            } catch (error) {
                console.error("Не удалось скопировать:", error);
                button.textContent = "!";
            }

            setTimeout(() => {
                button.innerHTML = COPY_ICON;
                button.classList.remove("is-copied");
            }, 1500);
        });
    });
}