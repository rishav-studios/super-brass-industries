import { PageTransitionOverlay } from "@/components/animations/transitions/PageTransitionOverlay";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import LenisProvider from "@/components/providers/LenisProvider";
import { PageTransitionProvider } from "@/components/providers/PageTransitionProvider";
import FloatingActions from "@/components/shared/FloatingActions";
import JsonLd from "@/components/shared/JsonLd";
import {
    buildOrganizationSchema,
    buildWebSiteSchema,
    DEFAULT_OG_IMAGE,
    SITE_NAME,
    SITE_URL,
} from "@/lib/seo";
import { routing } from "@/i18n/routing";
import { Toaster } from "@super/ui/components/shadcn/sonner";
import { TooltipProvider } from "@super/ui/components/shadcn/tooltip";
import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { ViewTransitions } from "next-view-transitions";
import { notFound } from "next/navigation";
// CSS and Font moved to root app/layout.tsx

export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    title: {
        default: `${SITE_NAME} | Precision Brass Components Manufacturer & Exporter`,
        template: `%s | ${SITE_NAME}`,
    },
    description:
        "ISO 9001:2015 certified OEM manufacturer of precision CNC turned brass components in Jamnagar, India. Custom inserts, terminals, screws, auto & gas parts with ±0.005 mm tolerance and 24-hour RFQ turnaround.",
    keywords: [
        "Super Brass Industries",
        "precision brass components",
        "brass manufacturer Jamnagar",
        "CNC turned brass parts",
        "brass inserts",
        "brass electrical terminals",
        "brass auto parts",
        "OEM brass components India",
        "CW614N brass machining",
        "RoHS lead-free brass parts",
    ],
    authors: [{ name: SITE_NAME, url: SITE_URL }],
    creator: SITE_NAME,
    publisher: SITE_NAME,
    applicationName: SITE_NAME,
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
        },
    },
    icons: {
        icon: "/favicon.ico",
    },
    openGraph: {
        type: "website",
        siteName: SITE_NAME,
        title: `${SITE_NAME} | Precision Brass Components Manufacturer`,
        description:
            "Precision CNC turned brass components engineered for global OEMs across 18+ countries. ISO 9001:2015 certified facility in Jamnagar, India.",
        images: [
            {
                url: `${SITE_URL}${DEFAULT_OG_IMAGE}`,
                width: 1200,
                height: 630,
                alt: `${SITE_NAME} Precision Brass Components`,
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: `${SITE_NAME} | Precision Brass Components Manufacturer`,
        description:
            "Precision CNC turned brass components engineered for global OEMs across 18+ countries.",
        images: [`${SITE_URL}${DEFAULT_OG_IMAGE}`],
    },
};

export default async function LocaleLayout({
    children,
    params,
}: {
    children: React.ReactNode;
    params: Promise<{ locale: string }>;
}) {
    const { locale } = await params;

    // Ensure that the incoming `locale` is valid
    if (!routing.locales.includes(locale as any)) {
        notFound();
    }

    // Providing all messages to the client side
    const messages = await getMessages();

    return (
        <NextIntlClientProvider messages={messages}>
            <JsonLd data={[buildOrganizationSchema(), buildWebSiteSchema()]} />
            <TooltipProvider>
                <ViewTransitions>
                    <PageTransitionProvider>
                        <LenisProvider>
                            <PageTransitionOverlay />
                            <Toaster position="top-right" richColors />
                            <Navbar facilityCategories={[
                                {
                                    display_name: "Manufacturing Facility",
                                    id: "123d",
                                    name: "Manufacturing Facility",
                                    slug: "manufacturing",
                                    seo_metadata: {
                                        meta_title: "",
                                        meta_description: "",
                                    },
                                },
                                {
                                    display_name: "Testing Facility",
                                    id: "123f",
                                    name: "Testing Facility",
                                    slug: "testing",
                                    seo_metadata: {
                                        meta_title: "",
                                        meta_description: "",
                                    },
                                }
                            ]} />
                            <div>
                                {children}
                            </div>
                            <FloatingActions />
                            <Footer />
                        </LenisProvider>
                    </PageTransitionProvider>
                </ViewTransitions>
            </TooltipProvider>
        </NextIntlClientProvider>
    );
}
