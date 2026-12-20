import { useInView } from "motion/react";
import { useSyncExternalStore } from "react";

/**
 * Whether the first-load intro has started lifting.
 *
 * Entrance animations wait for this so they play as the intro panel lifts, instead of
 * finishing unseen behind it. Module state: false on every full load or refresh until
 * IntroLoader starts its exit, then true for the rest of the page session, so client-side
 * navigations animate immediately as before. Only ever set on the client.
 */
let revealed = false;
const listeners = new Set<() => void>();

export const markIntroRevealed = () => {
    if (revealed) return;
    revealed = true;
    listeners.forEach((listener) => listener());
};

const subscribe = (listener: () => void) => {
    listeners.add(listener);
    return () => {
        listeners.delete(listener);
    };
};

/** Never hold animations back past the intro's own CSS fallback exit (≈5–6s), whatever happens. */
const FAILSAFE_MS = 6500;
if (typeof window !== "undefined") {
    window.setTimeout(markIntroRevealed, Math.max(0, FAILSAFE_MS - performance.now()));
}

/**
 * True once the intro has started lifting. Use it to gate mount animations:
 * `animate={revealed ? target : undefined}` keeps the element at `initial` until then.
 */
export const useIntroRevealed = () => useSyncExternalStore(subscribe, () => revealed, () => false);

/**
 * motion's `useInView` that also waits for the intro, so elements already on screen
 * animate in as the page is revealed rather than behind the loader.
 */
export const useRevealInView = (...args: Parameters<typeof useInView>) => {
    const inView = useInView(...args);
    return useIntroRevealed() && inView;
};
