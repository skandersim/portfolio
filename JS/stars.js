import { $, $$ } from './utils.js';

const REPEL_RADIUS = 200;
const RING_REPEL_RADIUS = 160;

export function initStars() {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mouse = {x: -9999, y: -9999};
    const fields = [];

    $$('.section--light, .section--dark').forEach((section) => {
        const canvas = document.createElement("canvas");
        canvas.className = "star-field";
        section.prepend(canvas);

        fields.push({
            section,
            canvas,
            ctx: canvas.getContext("2d"),
            isLight: section.classList.contains("section--light"),
            points: [],
            rings: [],
            height: 0,
            width: 0,
        });
    });

    function createStars(width, height) {
        const count = Math.round((width * height) / 2500);
        return Array.from({length: count}, () => {
            const x = Math.random() * width;
            const y = Math.random() * height;
            return {
                x, y, baseX: x, baseY: y,
                r: Math.random() * 1.4 + 0.5,
                alpha: Math.random() * 0.5 + 0.35,
                phase: Math.random() * Math.PI * 2,
            };
        });
    };

    function createRings(width, height) {
        const base = Math.min(width, height);
        const specs = [
            {cx: width * 0.82, cy: height * 0.22, r: base * 0.42},
            {cx: width * 0.18, cy: height * 0.78, r: base * 0.36},
            {cx: width * 0.5, cy: height * 0.55, r: base * 0.5},
        ];
        const segments = 2000;

        return specs.map((spec) => {
            const ring = [];
            for (let i = 0; i < segments; i++) {
                const angle = (i / segments) * Math.PI * 2;
                const x = spec.cx + Math.cos(angle) * spec.r;
                const y = spec.cy + Math.sin(angle) * spec.r;
                ring.push({x, y, baseX: x, baseY: y});
            }
            return ring;
        });     
    };
    
    function resizeField(field) {
        const rect = field.section.getBoundingClientRect();
        const dpr = window.devicePixelRatio || 1;

        field.width = rect.width;
        field.height = rect.height;
        field.canvas.width = Math.round(field.width * dpr);
        field.canvas.height = Math.round(field.height * dpr);
        field.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        if (field.isLight) {
            field.rings = createRings(field.width, field.height);
            field.points = [];
        } else {
            field.points = createStars(field.width, field.height);
            field.rings = [];
        }
    }

    function pushPoint(point, mx, my, radius, maxForce) {
        const dx = point.x - mx;
        const dy = point.y - my;
        const dist = Math.hypot(dx, dy);

        if (dist < radius && dist > 0) {
            const force = (1 - dist / radius) * maxForce;
            point.x += (dx / dist) * force;
            point.y += (dy / dist) * force;
        }

        point.x += (point.baseX - point.x) * 0.04;
        point.y += (point.baseY - point.y) * 0.04;
    }

    function drawField(field, time) {
        const {ctx, points, rings, width, height, section, isLight} = field;
        const rect = section.getBoundingClientRect();
        const mx = mouse.x - rect.left;
        const my = mouse.y - rect.top;

        ctx.clearRect(0, 0, width, height);

        if (isLight) {
            ctx.strokeStyle = "rgba(23, 23, 22, 0.14)";
            ctx.lineWidth = 0.9;

            rings.forEach((ring) => {
                ring.forEach((point) => pushPoint(point, mx, my, RING_REPEL_RADIUS, 5));

                ctx.beginPath();
                ring.forEach((point, i) => {
                    if (i === 0) {
                        ctx.moveTo(point.x, point.y);
                    } else {
                        ctx.lineTo(point.x, point.y);
                    }
                });
                ctx.closePath();
                ctx.stroke();
            });
            return;
        }

        points.forEach((star) => {
            pushPoint(star, mx, my, REPEL_RADIUS, 6);

            const twinkle = 0.75 + 0.25 * Math.sin(time * 0.002 + star.phase);
            ctx.beginPath();
            ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(241, 240, 237, ${star.alpha * twinkle})`;
            ctx.fill();
        });
    }

    function loop(time) {
        fields.forEach((field) => drawField(field, time));
        requestAnimationFrame(loop);
    }

    window.addEventListener("mousemove", (event) => {
        mouse.x = event.clientX;
        mouse.y = event.clientY;
    });

    window.addEventListener("mouseout", (event) => {
        if (!event.relatedTarget) {
            mouse.x = -9999;
            mouse.y = -9999;
        }
    });

    const observer = new ResizeObserver(() => fields.forEach(resizeField));
    fields.forEach((field) => observer.observe(field.section));

    fields.forEach(resizeField);

    if (reduceMotion) {
        fields.forEach((field) => drawField(field, 0));
    } else {
        requestAnimationFrame(loop);
    }
}