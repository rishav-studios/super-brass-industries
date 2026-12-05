import AboutHero from "@/components/pages/about/hero/AboutHero";
import AboutIntro from "@/components/pages/about/intro/AboutIntro";
import AboutJourney from "@/components/pages/about/journey/AboutJourney";
import AboutVisionMission from "@/components/pages/about/vision-mission/AboutVisionMission";
import HomeCTA from "@/components/pages/home/cta/HomeCTA";
import JsonLd from "@/components/shared/JsonLd";
import {
    buildBreadcrumbSchema,
    buildWebPageSchema,
    createPageMetadata,
} from "@/lib/seo";
import type { Metadata } from "next";

interface AboutPageProps {
    params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: AboutPageProps): Promise<Metadata> {
    const { locale } = await params;

    return createPageMetadata({
        locale,
        path: "/about",
        title: "About Us | ISO 9001:2015 Brass OEM Manufacturer in Jamnagar",
        description:
            "Founded in 2012 in Jamnagar, India, Super Brass Industries manufactures zero-defect CNC turned brass components for global OEMs across 18+ countries.",
        keywords: [
            "About Super Brass Industries",
            "Jamnagar brass manufacturer",
            "ISO 9001:2015 brass factory",
            "OEM brass components India",
            "CNC turning workshop Jamnagar",
        ],
        image: "/about/vision-brass.jpg",
        imageAlt: "Super Brass Industries Precision Manufacturing",
    });
}

const AboutPage = async ({ params }: AboutPageProps) => {
    const { locale } = await params;

    const schemas = [
        buildWebPageSchema(
            "AboutPage",
            "About Super Brass Industries",
            "Founded in 2012 in Jamnagar, Gujarat — precision CNC brass component OEM manufacturing for global supply chains.",
            "/about",
            locale
        ),
        buildBreadcrumbSchema(
            [
                { name: "Home", path: "/" },
                { name: "About Us", path: "/about" },
            ],
            locale
        ),
    ];

    return (
        <div>
            <JsonLd data={schemas} />
            <AboutHero />
            <AboutIntro />
            <AboutJourney />
            <AboutVisionMission />
            {/* <AboutCertificates /> */}
            <HomeCTA />
        </div>
    );
};

export default AboutPage;
