import LegalDocumentLayout, { LegalSectionItem } from "@/components/pages/legal/LegalDocumentLayout";
import JsonLd from "@/components/shared/JsonLd";
import {
    buildBreadcrumbSchema,
    buildWebPageSchema,
    createPageMetadata,
} from "@/lib/seo";
import type { Metadata } from "next";

interface PrivacyPolicyPageProps {
    params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PrivacyPolicyPageProps): Promise<Metadata> {
    const { locale } = await params;

    return createPageMetadata({
        locale,
        path: "/privacy-policy",
        title: "Privacy Policy",
        description:
            "How Super Brass Industries collects, protects, and safeguards business contact details, RFQ inquiries, and confidential 2D/3D engineering drawings.",
        keywords: [
            "Super Brass Industries privacy policy",
            "CAD drawing confidentiality",
            "NDA data protection",
        ],
    });
}

const PRIVACY_SECTIONS: LegalSectionItem[] = [
    {
        id: "overview",
        number: "01",
        title: "Overview & Data Controller",
        paragraphs: [
            "Super Brass Industries ('Company', 'we', 'our') respects the privacy of our visitors, prospective OEM partners, and business customers. This Privacy Policy explains how we collect, use, store, and protect information submitted through our website, RFQ forms, and direct engineering communications.",
            "The data controller responsible for information collected on this website is Super Brass Industries, Jamnagar, Gujarat, India.",
        ],
    },
    {
        id: "information-collected",
        number: "02",
        title: "Information We Collect",
        paragraphs: [
            "We collect only the business and technical information reasonably required to evaluate inquiries, prepare manufacturing quotations, and fulfill export orders:",
        ],
        bullets: [
            "Business Contact Details: Name, job title, company name, work email address, telephone/WhatsApp number, and shipping destination.",
            "Technical & RFQ Data: Engineering drawings (.PDF, .DWG, .DXF), 3D CAD models (.STEP, .IGES), alloy specifications, annual volume estimates, and packaging instructions.",
            "Technical Usage Metadata: Standard server logs, browser type, language/locale preference, and anonymized session metrics used solely for site reliability and security.",
        ],
    },
    {
        id: "cad-confidentiality",
        number: "03",
        title: "Confidentiality of CAD Drawings & Proprietary Files",
        paragraphs: [
            "We recognize that engineering prints and 3D models contain sensitive proprietary intellectual property. All drawings uploaded via our Quote or Contact forms are routed directly to our internal estimating and production engineering servers.",
            "We never sell, publish, redistribute, or use customer CAD files to train public models or supply third-party competitors. Upon customer request, uploaded drawings are purged from active quoting servers if an RFQ does not proceed to production.",
        ],
    },
    {
        id: "purpose-of-use",
        number: "04",
        title: "How We Use Collected Information",
        paragraphs: [
            "Information submitted to Super Brass Industries is used strictly for legitimate business and manufacturing purposes:",
        ],
        bullets: [
            "Conducting Design for Manufacturability (DFM) reviews and preparing 24-hour commercial quotations.",
            "Executing mutual Non-Disclosure Agreements (NDAs), Purchase Orders, and export customs documentation.",
            "Coordinating logistics, freight forwarding, and quality certification records (MTC, PPAP, RoHS declarations).",
            "Responding to direct engineering, sample, or customer support inquiries.",
        ],
    },
    {
        id: "data-sharing",
        number: "05",
        title: "Third-Party Disclosure & Sub-Processors",
        paragraphs: [
            "We do not sell, rent, or trade your personal or corporate contact data. Information is shared strictly on a need-to-know basis with essential operational partners bound by confidentiality obligations—such as accredited surface-plating specialists (only part geometry without customer identity where feasible), freight forwarders, and customs brokers handling your shipment.",
        ],
    },
    {
        id: "retention-security",
        number: "06",
        title: "Data Security & Retention",
        paragraphs: [
            "We implement industry-standard administrative, technical, and access-control safeguards including TLS encryption in transit, role-restricted internal CAD storage, and regular security reviews.",
            "Commercial records, inspection reports, and order histories are retained as required to fulfill ongoing warranty obligations, ISO 9001:2015 audit traceability, and applicable Indian export & tax regulations.",
        ],
    },
    {
        id: "cookies-preferences",
        number: "07",
        title: "Cookies & Language Preferences",
        paragraphs: [
            "Our website uses minimal functional storage solely to preserve your selected language/locale (such as English, German, French, Italian, Dutch, Portuguese, or Arabic) and ensure smooth page navigation. We do not deploy intrusive third-party advertising trackers.",
        ],
    },
    {
        id: "your-rights",
        number: "08",
        title: "International Transfers & Your Rights",
        paragraphs: [
            "Because we serve OEM manufacturers across Europe, North America, the Middle East, and Asia, business contact data may be processed at our Jamnagar headquarters in India. Regardless of jurisdiction (including EEA/UK GDPR), you retain the right to request access to, correction of, or deletion of your business contact details and unpublished RFQ files.",
            "To exercise any privacy or data deletion request, please email info@superbrassindustries.com and our compliance desk will respond within 5 business days.",
        ],
    },
];

export default async function PrivacyPolicyPage({ params }: PrivacyPolicyPageProps) {
    const { locale } = await params;

    const schemas = [
        buildWebPageSchema(
            "WebPage",
            "Privacy Policy",
            "How Super Brass Industries safeguards business contact information, RFQ specifications, and confidential engineering drawings.",
            "/privacy-policy",
            locale
        ),
        buildBreadcrumbSchema(
            [
                { name: "Home", path: "/" },
                { name: "Privacy Policy", path: "/privacy-policy" },
            ],
            locale
        ),
    ];

    return (
        <>
            <JsonLd data={schemas} />
            <LegalDocumentLayout
                eyebrow="Data Protection & Confidentiality"
                title="Privacy Policy"
                subtitle="How Super Brass Industries safeguards business contact information, RFQ specifications, and confidential engineering drawings."
                effectiveDate="November 2026"
                documentCode="SBI-PP-2026"
                summaryNote="Your technical drawings and business inquiries are treated with strict industrial confidentiality. We collect only the contact and CAD data needed to prepare quotations and deliver components, and we never sell or share your information with unauthorized third parties."
                sections={PRIVACY_SECTIONS}
                crossLink={{
                    label: "Read Terms of Service",
                    href: "/terms",
                }}
            />
        </>
    );
}
