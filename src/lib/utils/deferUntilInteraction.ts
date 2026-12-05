// Shared trigger for anything that shouldn't cost bandwidth/parse time until
// the visitor actually shows intent to use the page (analytics, embeds, etc).
const TRIGGER_EVENTS = ["scroll", "mousemove", "touchstart", "keydown"] as const;

type DeferOptions = {
	// Run the callback after this many ms even if the visitor never interacts.
	fallbackMs?: number;
};

export function deferUntilInteraction(callback: () => void, { fallbackMs }: DeferOptions = {}) {
	let fallbackTimer: number | undefined;

	const trigger = () => {
		TRIGGER_EVENTS.forEach((event) => window.removeEventListener(event, trigger));
		window.clearTimeout(fallbackTimer);
		callback();
	};
	TRIGGER_EVENTS.forEach((event) => window.addEventListener(event, trigger, { once: true, passive: true }));

	if (fallbackMs !== undefined) {
		fallbackTimer = window.setTimeout(trigger, fallbackMs);
	}
}
