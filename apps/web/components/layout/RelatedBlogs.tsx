"use client";

import { usePathname } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import Script from "next/script";
import { useEffect, useState } from "react";

// Lumenario's "Related blogs" widget. Lumenario runs the /blogs section of the site;
// this shows up to 3 of their articles that relate to the page being viewed.
const WIDGET_SRC = "https://superbrass-origin-21dfefd9333b6a7c.lumenario.com/_plugins/related-blogs/embed.js";
const TARGET_ID = "intunely-superbrass-origin-21dfefd9333b6a7c-lumenario-com-related-blogs";
const TENANT_ID = "25";
const LIMIT = 3;

// Locale-free paths (usePathname strips the locale) where the widget is not shown.
const HIDDEN_ON = ["/privacy-policy", "/terms"];

// The widget reads the page's title, description and headings when it mounts. After a
// client-side navigation, give the new page's metadata a moment to land first.
const MOUNT_DELAY_MS = 300;

type IntunelyRelatedBlogs = {
    mount: (options: Record<string, unknown>) => Promise<unknown>;
};

declare global {
    interface Window {
        IntunelyRelatedBlogs?: IntunelyRelatedBlogs;
    }
}

const RelatedBlogs = () => {
    const pathname = usePathname();
    const heading = useTranslations("RelatedBlogs")("heading");
    const [ready, setReady] = useState(false);
    const hidden = HIDDEN_ON.some((path) => pathname === path || pathname.startsWith(`${path}/`));

    // The script is loaded without data attributes so it doesn't mount itself; we mount it
    // here instead, and again on every navigation, since the site changes pages without a reload.
    useEffect(() => {
        if (!ready || hidden) return;
        const timer = setTimeout(() => {
            window.IntunelyRelatedBlogs?.mount({
                tenantId: TENANT_ID,
                target: `#${TARGET_ID}`,
                heading,
                limit: LIMIT,
                // Read the page's own content, not the navbar, footer or this widget.
                articleSelector: "#page-content",
            });
        }, MOUNT_DELAY_MS);
        return () => clearTimeout(timer);
    }, [ready, hidden, pathname, heading]);

    return (
        <>
            <Script src={WIDGET_SRC} strategy="afterInteractive" onReady={() => setReady(true)} />
            {!hidden && <div id={TARGET_ID} />}
        </>
    );
};

export default RelatedBlogs;
