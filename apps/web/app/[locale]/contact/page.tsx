import ContactPageContent from "@/components/pages/contact/ContactPageContent";
import JsonLd from "@/components/shared/JsonLd";
import {
    buildBreadcrumbSchema,
    buildWebPageSchema,
    createPageMetadata,
} from "@/lib/seo";
import type { Metadata } from "next";

interface ContactPageProps {
    params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: ContactPageProps): Promise<Metadata> {
    const { locale } = await params;

    return createPageMetadata({
        locale,
        path: "/contact",
        title: "Contact Us & Request a Quote | 24-Hour Brass RFQ Desk",
        description:
            "Contact Super Brass Industries in Jamnagar, India. Submit 2D/3D CAD drawings (.STEP, .DWG, .PDF) for custom CNC brass parts with NDA protection and 24-hour quotation turnaround.",
        keywords: [
            "request brass quotation",
            "custom brass parts RFQ",
            "contact Super Brass Industries",
            "CNC brass machining quote India",
            "CAD drawing brass manufacturer",
        ],
        image: "/about/mission-cnc.jpg",
        imageAlt: "Super Brass Industries Engineering & RFQ Desk",
    });
}

const ContactPage = async ({ params }: ContactPageProps) => {
    const { locale } = await params;

    const schemas = [
        buildWebPageSchema(
            "ContactPage",
            "Contact Super Brass Industries",
            "Submit custom 2D/3D engineering drawings or RFQ inquiries for precision CNC turned brass components.",
            "/contact",
            locale
        ),
        buildBreadcrumbSchema(
            [
                { name: "Home", path: "/" },
                { name: "Contact", path: "/contact" },
            ],
            locale
        ),
    ];

    return (
        <>
            <JsonLd data={schemas} />
            <ContactPageContent />
        </>
    );
};

export default ContactPage;
