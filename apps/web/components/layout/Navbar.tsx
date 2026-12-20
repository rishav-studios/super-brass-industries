"use client";

import { LanguageSwitcher } from "@/components/shared/LanguageSwitcher";
import { TransitionLink } from "@/components/shared/TransitionLink";
import { icons } from "@super/ui";

import { CATEGORIES } from "@/constants/categories";
import { LANGUAGES } from "@/constants/site_languages";
import { cn } from "@super/ui/lib/utils";
import { useLenis } from "lenis/react";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import Logo from "../pages/home/hero/Logo";
import { Arrow, CustomLink } from "../shared/clickables/CustomLink";
import { buttonBaseClasses } from "../shared/clickables/variantClasses";

type NavLink = {
    name: string,
    href: string,
    key: string;
    type: "link" | "dropdown"
}

const NAV_LINK_DEFS: Omit<NavLink, 'name'>[] = [
    // { href: "/home", type: "link", key: "home" },
    { href: "/about", type: "link", key: "about" },
    { href: "/categories", type: "dropdown", key: "categories" },
    { href: "/contact", type: "link", key: "contact" },
    { href: "/blogs/", type: "link", key: "blog" },
];

// Scroll range: transformation starts at 0px and completes at 150px
const SCROLL_START = 0;
const SCROLL_END = 150;


type NavbarT = ReturnType<typeof useTranslations<'Navbar'>>;
const navLabel = (t: NavbarT, key: string) => {
    const k = key as Parameters<NavbarT>[0];
    return t.has(k) ? t(k) : key === "blog" ? "Blog" : key;
};

/** Full-screen slide-in menu shown below the `lg` breakpoint. */
const MobileNavigation = ({
    isOpen,
    setIsOpen,
}: {
    isOpen: boolean;
    setIsOpen: (v: boolean) => void;
}) => {
    const t = useTranslations('Navbar');
    const [categoriesOpen, setCategoriesOpen] = useState(false);
    const close = () => setIsOpen(false);
    const linkClass = "flex items-center justify-between w-full text-2xl sm:text-3xl font-bold py-4 text-white border-b border-white/10 transition-colors hover:text-white/70";

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Overlay */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.6 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        onClick={close}
                        className="fixed inset-0 bg-black z-10000 lg:hidden"
                    />

                    {/* Drawer */}
                    <motion.div
                        id="mobile-navigation"
                        role="dialog"
                        aria-modal="true"
                        aria-label="Site navigation"
                        initial={{ x: "100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "100%" }}
                        transition={{ type: "spring", stiffness: 300, damping: 32 }}
                        data-lenis-prevent
                        className="fixed top-0 right-0 bottom-0 w-full sm:max-w-md bg-primary z-10001 flex flex-col lg:hidden overflow-y-auto overscroll-contain"
                    >
                        <div className="flex justify-between items-center h-16 px-[5%] sm:px-6 border-b border-white/10 shrink-0">
                            <TransitionLink href="/" onClick={close} className="block h-16 py-4" aria-label="Home">
                                <Logo className="h-full w-max" />
                            </TransitionLink>
                            <button
                                type="button"
                                onClick={close}
                                aria-label="Close menu"
                                className="p-2 -mr-2 text-white hover:bg-white/10 rounded-full transition-colors cursor-pointer"
                            >
                                <icons.x className="w-6 h-6" />
                            </button>
                        </div>

                        <nav className="flex flex-col px-[5%] sm:px-6 py-6 flex-1">
                            {NAV_LINK_DEFS.map((link, i) => (
                                <motion.div
                                    key={link.key}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.1 + i * 0.05 }}
                                >
                                    {link.type === "dropdown" ? (
                                        <>
                                            <button
                                                type="button"
                                                onClick={() => setCategoriesOpen((v) => !v)}
                                                aria-expanded={categoriesOpen}
                                                className={cn(linkClass, "cursor-pointer text-left")}
                                            >
                                                {navLabel(t, link.key)}
                                                <icons.chevronDown className={cn("w-6 h-6 transition-transform duration-300", categoriesOpen && "rotate-180")} />
                                            </button>
                                            <AnimatePresence initial={false}>
                                                {categoriesOpen && (
                                                    <motion.ul
                                                        initial={{ height: 0, opacity: 0 }}
                                                        animate={{ height: "auto", opacity: 1 }}
                                                        exit={{ height: 0, opacity: 0 }}
                                                        transition={{ duration: 0.3 }}
                                                        className="overflow-hidden border-b border-white/10"
                                                    >
                                                        <li>
                                                            <TransitionLink href={link.href} onClick={close} className="block py-2.5 pl-4 text-base font-semibold text-white">
                                                                {navLabel(t, link.key)} &rarr;
                                                            </TransitionLink>
                                                        </li>
                                                        {CATEGORIES.map((cat) => (
                                                            <li key={cat.slug}>
                                                                <TransitionLink href={`/categories/${cat.slug}`} onClick={close} className="block py-2.5 pl-4 text-base text-white/70 hover:text-white transition-colors">
                                                                    {cat.title}
                                                                </TransitionLink>
                                                            </li>
                                                        ))}
                                                        <li className="h-3" />
                                                    </motion.ul>
                                                )}
                                            </AnimatePresence>
                                        </>
                                    ) : link.href.startsWith("/blogs") ? (
                                        <a href={link.href} onClick={close} className={linkClass}>
                                            {navLabel(t, link.key)}
                                        </a>
                                    ) : (
                                        <TransitionLink href={link.href} onClick={close} className={linkClass}>
                                            {navLabel(t, link.key)}
                                        </TransitionLink>
                                    )}
                                </motion.div>
                            ))}
                        </nav>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="px-[5%] sm:px-6 pb-8 pt-4 shrink-0"
                        >
                            <TransitionLink
                                href="/contact"
                                onClick={close}
                                className="flex w-full items-center justify-center gap-2 text-base font-semibold text-primary bg-white rounded-md py-4 transition-all active:scale-[0.98]"
                            >
                                {t('requestQuote')}
                                <icons.arrowRight className="w-4 h-4" />
                            </TransitionLink>
                        </motion.div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

const Navbar = () => {
    const { scrollY } = useScroll();
    const [isMobileOpen, setIsMobileOpen] = useState(false);
    const t = useTranslations('Navbar');
    const lenis = useLenis();

    // Freeze page scroll while the mobile drawer is open, close it on Escape
    // and whenever the viewport grows into the desktop layout.
    useEffect(() => {
        if (!isMobileOpen) return;
        lenis?.stop();
        const html = document.documentElement;
        const prevOverflow = html.style.overflow;
        html.style.overflow = "hidden";

        const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsMobileOpen(false);
        const desktop = window.matchMedia("(min-width: 1024px)");
        const onDesktop = (e: MediaQueryListEvent) => e.matches && setIsMobileOpen(false);
        window.addEventListener("keydown", onKey);
        desktop.addEventListener("change", onDesktop);

        return () => {
            lenis?.start();
            html.style.overflow = prevOverflow;
            window.removeEventListener("keydown", onKey);
            desktop.removeEventListener("change", onDesktop);
        };
    }, [isMobileOpen, lenis]);

    const color = useTransform(scrollY, [SCROLL_START, SCROLL_END], ["rgba(255, 255, 255, 0)", "rgba(255, 255, 255, 1)"])
    const textColor = useTransform(scrollY, [SCROLL_START, SCROLL_END], ["rgba(255, 255, 255, 1)", "rgba(0, 0, 0, 1)"])
    const logoColor = useTransform(scrollY, [SCROLL_START, SCROLL_END], ["rgba(255, 255, 255, 1)", "rgb(26, 40, 69)"])
    const linkColor = useTransform(scrollY, [SCROLL_START, SCROLL_END], ["rgba(255, 255, 255, 1)", "rgb(26, 40, 69)"])
    const linkTextColor = useTransform(scrollY, [SCROLL_START, SCROLL_END], ["rgba(0, 0, 0, 1)", "rgba(255, 255, 255, 1)"])
    const arrowColor = useTransform(scrollY, [SCROLL_START, SCROLL_END], ["rgb(26, 40, 69)", "rgba(255, 255, 255, 1)"])
    const boxShadow = useTransform(scrollY, [SCROLL_START, SCROLL_END], ["", "0 4px 6px -1px rgba(26, 40, 69, 0.3)"])
    // Each value is mapped directly from scroll position — no boolean, no state
    const y = useTransform(scrollY, [SCROLL_START, SCROLL_END], [0, 18]);
    const width = useTransform(scrollY, [SCROLL_START, SCROLL_END], ["100%", "90%"]);
    const innerContainerWidth = useTransform(scrollY, [SCROLL_START, SCROLL_END], ["90%", "99%"]);
    const borderRadius = useTransform(scrollY, [SCROLL_START, SCROLL_END], [0, 12])
    const innerContainerPaddingLeft = useTransform(scrollY, [SCROLL_START, SCROLL_END], [0, 16]);

    return (
        <>
            <MobileNavigation isOpen={isMobileOpen} setIsOpen={setIsMobileOpen} />
            <motion.nav
                style={{ y }}
                className="flex fixed left-0 right-0 z-9999 w-full pointer-events-auto"
            >
                <motion.div
                    style={{
                        width,
                        borderRadius,
                        backgroundColor: color,
                        boxShadow
                    }}
                    className={cn("mx-auto",)}
                >
                    {/* Container component */}
                    <motion.div
                        style={{
                            width: innerContainerWidth,
                            paddingLeft: innerContainerPaddingLeft
                        }}
                        className="mx-auto flex items-center h-16 gap-4 lg:gap-12">
                        <div className="h-16 py-4 relative shrink-0">
                            <CustomLink variant="custom" href="/" isNormal className="h-full block">
                                <Logo className="h-full w-max" style={{ fill: logoColor }} />
                            </CustomLink>
                        </div>
                        <div className="hidden lg:flex gap-6">
                            {NAV_LINK_DEFS.map((link) => (
                                <CustomLink
                                    key={link.key}
                                    href={link.href}
                                    native={link.href.startsWith("/blogs")}
                                    className="transition-colors"
                                    style={{ color: textColor }}
                                >
                                    {navLabel(t, link.key)}
                                </CustomLink>
                            ))}
                        </div>
                        <div className="flex ml-auto gap-2 sm:gap-3 items-center">
                            <LanguageSwitcher languages={LANGUAGES} />
                            <CustomLink href="/contact" variant="custom" className={cn(buttonBaseClasses, "pr-2! hidden sm:flex px-4 lg:px-6")} style={{ backgroundColor: linkColor, color: linkTextColor }}>
                                {t('requestQuote')}
                                <Arrow variant="primary" style={{ backgroundColor: arrowColor, color: linkColor }} />
                            </CustomLink>
                            <motion.button
                                type="button"
                                onClick={() => setIsMobileOpen(true)}
                                aria-label="Open menu"
                                aria-expanded={isMobileOpen}
                                aria-controls="mobile-navigation"
                                style={{ color: textColor }}
                                className="lg:hidden -mr-1 p-2 rounded-md cursor-pointer"
                            >
                                <icons.menu className="w-6 h-6" />
                            </motion.button>
                        </div>
                    </motion.div>
                </motion.div>
            </motion.nav>
        </>
    );
};

export default Navbar;