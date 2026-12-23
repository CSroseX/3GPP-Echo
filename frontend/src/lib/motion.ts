/**
 * Motion helpers. The look of every move (distance, speed, curve) is in theme/motion.css.
 * Both do nothing when the visitor prefers reduced motion, and without JavaScript everything stays visible.
 */
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

type From = 'below' | 'left' | 'right' | 'pop';
export interface Reveal {
	/** Place in a group: each step waits a little longer. */
	step?: number;
	from?: From;
}

let observer: IntersectionObserver | undefined;
function watch(el: HTMLElement) {
	observer ??= new IntersectionObserver(
		(entries) => {
			for (const e of entries) {
				const above = e.boundingClientRect.top < (e.rootBounds?.top ?? 0);
				(e.target as HTMLElement).dataset.reveal = e.isIntersecting ? 'in' : above ? 'above' : 'out';
			}
		},
		{ rootMargin: '-72px 0px -7% 0px' }
	);
	observer.observe(el);
}

/** Fades an element in as it scrolls into view and out again as it leaves. */
export function reveal(el: HTMLElement, { step = 0, from = 'below' }: Reveal = {}) {
	if (reduced()) return;
	el.dataset.reveal = 'out';
	el.dataset.from = from;
	el.style.setProperty('--step', String(step));
	watch(el);
	return { destroy: () => observer?.unobserve(el) };
}

/** Writes the mouse position over an element as --px / --py, from -1 to 1. */
export function pointer(el: HTMLElement) {
	if (reduced() || !matchMedia('(hover: hover)').matches) return;
	const set = (x: number, y: number) => {
		el.style.setProperty('--px', x.toFixed(3));
		el.style.setProperty('--py', y.toFixed(3));
	};
	const move = (e: PointerEvent) => {
		const r = el.getBoundingClientRect();
		set(((e.clientX - r.left) / r.width) * 2 - 1, ((e.clientY - r.top) / r.height) * 2 - 1);
	};
	const leave = () => set(0, 0);
	el.addEventListener('pointermove', move);
	el.addEventListener('pointerleave', leave);
	return {
		destroy() {
			el.removeEventListener('pointermove', move);
			el.removeEventListener('pointerleave', leave);
		}
	};
}
