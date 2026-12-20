"use client";

import { useLenis } from "lenis/react";
import { useEffect, useRef, useState } from "react";
import styles from "./IntroLoader.module.css";
import { markIntroRevealed } from "./introState";
import { LOGO_VIEWBOX, MARK_BOTTOM, MARK_TOP, WORDMARK } from "./logoPaths";

const NAVY = "#1a2845";
const BRASS = "#b8862f";

/** x (viewBox units) in the gap between the S symbol and the wordmark, where the cutter starts. */
const CUT_X = 1213;

/** Pause between the end of the logo animation and the page lifting. */
const HOLD_MS = 120;
/** With reduced motion the logo is static; keep it on screen briefly before fading. */
const REDUCED_MOTION_HOLD_MS = 600;

/**
 * Locks page scrolling while the loader is mounted (React removes this tag with it).
 * It is an animation rather than a plain declaration so that, if JavaScript never runs,
 * the lock still ends just after the CSS fallback exit (--exit-at 5s + ~1s of exit).
 */
const SCROLL_LOCK_CSS =
    "html{scrollbar-gutter:stable;animation:sbi-intro-scroll-lock 6.2s linear}" +
    "@keyframes sbi-intro-scroll-lock{from,to{overflow:hidden}}";

/**
 * Whether the intro has already played in this page session. Module state survives
 * client-side navigation (including language switches, which remount the locale layout)
 * but resets on every full load or refresh, which is exactly when the intro should play.
 * Only ever set on the client, inside an effect.
 */
let introPlayed = false;

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const isExitAnimation = (animation: Animation) => {
    const target = animation.effect instanceof KeyframeEffect ? animation.effect.target : null;
    return target?.hasAttribute("data-intro-exit") ?? false;
};

/**
 * Full-screen white intro shown on the first load of the site: the logo assembles, then the
 * panel lifts to reveal the page. Not shown again on client-side navigation.
 */
const IntroLoader = () => {
    const [visible, setVisible] = useState(() => !introPlayed);
    const rootRef = useRef<HTMLDivElement>(null);
    const logoRef = useRef<SVGSVGElement>(null);
    const lenis = useLenis();

    // Lenis scrolls programmatically on wheel input, which the CSS overflow lock can't stop.
    useEffect(() => {
        if (!visible || !lenis) return;
        lenis.stop();
        return () => lenis.start();
    }, [visible, lenis]);

    useEffect(() => {
        if (!visible) return;
        introPlayed = true;

        const root = rootRef.current;
        const logo = logoRef.current;
        if (!root || !logo || typeof root.getAnimations !== "function") {
            markIntroRevealed();
            setVisible(false);
            return;
        }

        let cancelled = false;
        (async () => {
            // The logo animation has been running in CSS since first paint; wait for the rest of it.
            await Promise.allSettled(logo.getAnimations({ subtree: true }).map((a) => a.finished));
            const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            await wait(reduceMotion ? REDUCED_MOTION_HOLD_MS : HOLD_MS);
            if (cancelled) return;

            // The exit is scheduled in CSS with a long fallback delay. Skip what is left of it so the
            // page lifts now, keeping the stagger between the logo, the panel and its edge.
            const exits = root.getAnimations({ subtree: true }).filter(isExitAnimation);
            const lead = Math.min(
                ...exits.map((a) => Number(a.effect?.getTiming().delay ?? 0) - Number(a.currentTime ?? 0)),
            );
            if (lead > 0) {
                for (const a of exits) a.currentTime = Number(a.currentTime ?? 0) + lead;
            }
            // The page is lifting now (or already was, if hydration came late): start entrance animations.
            markIntroRevealed();

            await Promise.allSettled(exits.map((a) => a.finished));
            if (!cancelled) setVisible(false);
        })();

        return () => {
            cancelled = true;
        };
    }, [visible]);

    if (!visible) return null;

    return (
        <>
            <style>{SCROLL_LOCK_CSS}</style>
            <div ref={rootRef} className={styles.root} aria-hidden="true" data-intro-loader="">
                <div className={styles.panel} data-intro-exit="">
                    <div className={styles.logoWrap} data-intro-exit="">
                        <div className={styles.slide}>
                            <svg
                                ref={logoRef}
                                className={styles.logo}
                                viewBox={`0 0 ${LOGO_VIEWBOX.width} ${LOGO_VIEWBOX.height}`}
                                overflow="visible"
                                focusable="false"
                            >
                                <defs>
                                    <linearGradient id="sbi-intro-tool-glow" x1="0" x2="1" y1="0" y2="0">
                                        <stop offset="0" stopColor={BRASS} stopOpacity="0" />
                                        <stop offset="0.5" stopColor={BRASS} stopOpacity="0.3" />
                                        <stop offset="1" stopColor={BRASS} stopOpacity="0" />
                                    </linearGradient>
                                    <linearGradient id="sbi-intro-glint" x1="0" x2="1" y1="0" y2="0">
                                        <stop offset="0" stopColor="#f3cf7a" stopOpacity="0" />
                                        <stop offset="0.36" stopColor="#d9a441" stopOpacity="0.5" />
                                        <stop offset="0.5" stopColor="#fff4d6" stopOpacity="0.95" />
                                        <stop offset="0.64" stopColor="#d9a441" stopOpacity="0.5" />
                                        <stop offset="1" stopColor="#f3cf7a" stopOpacity="0" />
                                    </linearGradient>
                                    <clipPath id="sbi-intro-logo-clip">
                                        <path d={MARK_TOP} />
                                        <path d={MARK_BOTTOM} />
                                        {WORDMARK.map((d, i) => (
                                            <path key={i} d={d} />
                                        ))}
                                    </clipPath>
                                </defs>

                                {/* Wordmark, hidden under the cutter's white cover until it sweeps past. */}
                                <g fill={NAVY}>
                                    {WORDMARK.map((d, i) => (
                                        <path key={i} d={d} />
                                    ))}
                                </g>
                                <g className={styles.cutter}>
                                    <rect x={CUT_X} y={-140} width={3200} height={1202} fill="#fff" />
                                    <g className={styles.tool}>
                                        <rect x={CUT_X - 80} y={-70} width={160} height={1062} fill="url(#sbi-intro-tool-glow)" />
                                        <rect x={CUT_X - 7} y={-70} width={14} height={1062} fill={BRASS} />
                                    </g>
                                </g>

                                {/* The two halves of the S symbol. */}
                                <g className={styles.markBottom} fill={NAVY}>
                                    <path d={MARK_BOTTOM} />
                                </g>
                                <g className={styles.markTop} fill={NAVY}>
                                    <path d={MARK_TOP} />
                                </g>

                                {/* Brass glint, clipped to the logo's shapes. */}
                                <g clipPath="url(#sbi-intro-logo-clip)">
                                    <g className={styles.glint}>
                                        <rect
                                            x={0}
                                            y={-100}
                                            width={520}
                                            height={1122}
                                            fill="url(#sbi-intro-glint)"
                                            transform="skewX(-22)"
                                        />
                                    </g>
                                </g>
                            </svg>
                        </div>
                    </div>
                    <div className={styles.edge} data-intro-exit="" />
                </div>
            </div>
        </>
    );
};

export default IntroLoader;
