import LegalDocumentLayout, { LegalSectionItem } from "@/components/pages/legal/LegalDocumentLayout";
import JsonLd from "@/components/shared/JsonLd";
import {
    buildBreadcrumbSchema,
    buildWebPageSchema,
    createPageMetadata,
} from "@/lib/seo";
import type { Metadata } from "next";

interface TermsPageProps {
    params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: TermsPageProps): Promise<Metadata> {
    const { locale } = await params;

    return createPageMetadata({
        locale,
        path: "/terms",
        title: "Terms of Service",
        description:
            "Commercial Terms of Service governing RFQ quotations, custom CAD drawings, tooling, quality inspection, and global OEM component supply by Super Brass Industries.",
        keywords: [
            "Super Brass Industries terms of service",
            "OEM manufacturing terms",
            "Incoterms brass supply",
        ],
    });
}

const TERMS_SECTIONS: LegalSectionItem[] = [
    {
        id: "scope",
        number: "01",
        title: "Scope & Applicability",
        paragraphs: [
            "These Terms of Service ('Terms') govern your access to the Super Brass Industries website and apply to all Requests for Quotation (RFQs), technical evaluations, tooling engagements, sample approvals, and commercial supply agreements entered into with Super Brass Industries ('Company', 'we', 'us'), located in Jamnagar, Gujarat, India.",
            "Where a separate Master Supply Agreement (MSA) or executed Purchase Order (PO) contains specific written terms signed by both parties, those written commercial terms prevail in the event of conflict.",
        ],
    },
    {
        id: "quotations",
        number: "02",
        title: "Quotations, Raw Material Indexing & Validity",
        paragraphs: [
            "Formal quotations issued by our estimating team reflect prevailing copper, zinc, and alloy rod indices (such as LME / Jamnagar foundry rates) at the time of issue.",
        ],
        bullets: [
            "Standard quotation validity is 15 calendar days unless explicitly stated otherwise on the formal PDF quote.",
            "Pricing is subject to re-confirmation prior to order acceptance if raw brass billet/rod indices fluctuate by more than ±3%.",
            "All prices are exclusive of GST, customs duties, freight, and insurance unless quoted under specific CIF or DDP Incoterms.",
        ],
    },
    {
        id: "drawings-tolerances",
        number: "03",
        title: "Engineering Drawings, Specifications & Tolerances",
        paragraphs: [
            "Custom OEM brass components are manufactured strictly according to customer-approved 2D drawings (.PDF/.DWG), 3D solid models (.STEP/.IGES), or mutually signed golden reference samples.",
        ],
        bullets: [
            "Unmarked linear and angular dimensions follow ISO 2768-mK general machining tolerances unless tighter CTQ callouts (up to ±0.005 mm) are specified on the print.",
            "Thread gauges conform to ISO metric, BS, DIN, or UNC/UNF Go/No-Go standards as designated by the buyer.",
            "For plated components, thread allowance and plating thickness (in microns) must be clearly stated prior to production.",
        ],
    },
    {
        id: "tooling-moq",
        number: "04",
        title: "Tooling, Fixtures & Minimum Order Quantities",
        paragraphs: [
            "Custom profiles, special form tools, broaches, or dedicated inspection fixtures may incur a one-time NRE (Non-Recurring Engineering) tooling charge, itemized transparently on the quotation.",
            "Minimum Order Quantities (MOQs) depend on bar diameter, machine setup (CNC vs. high-speed Traub), and plating batch minimums. Prototyping and First Article Inspection (FAI) sample lots are available prior to full production release.",
        ],
    },
    {
        id: "quality-inspection",
        number: "05",
        title: "Quality Control, Inspection & Batch Acceptance",
        paragraphs: [
            "Super Brass Industries operates under an ISO 9001:2015 certified Quality Management System. Every production batch undergoes in-process and pre-dispatch dimensional, thread, and visual inspection.",
            "EN 10204 3.1 Material Test Certificates (MTC), dimensional inspection reports, RoHS/REACH compliance declarations, and PPAP Level 3 documentation are supplied upon written request at the time of order placement.",
        ],
    },
    {
        id: "delivery-incoterms",
        number: "06",
        title: "Delivery, Incoterms & Risk of Loss",
        paragraphs: [
            "Estimated lead times commence once the Purchase Order, advance/payment terms, and final approved revision of the engineering drawing are received.",
        ],
        bullets: [
            "Export consignments are supplied under agreed Incoterms® 2020 (EXW Jamnagar, FOB Mundra/Nhava Sheva, CIF Destination Port, or Air Courier DDP).",
            "Packaging follows export-grade standards using VCI anti-tarnish liners, reinforced cartons, or fumigated wooden pallets.",
            "We are not liable for delays caused by force majeure, port congestion, customs inspections, or carrier disruptions outside our reasonable control.",
        ],
    },
    {
        id: "ip-nda",
        number: "07",
        title: "Intellectual Property & Confidentiality",
        paragraphs: [
            "All customer-supplied 2D/3D CAD files, part numbers, tooling designs funded by the customer, and commercial specifications remain the exclusive intellectual property of the respective buyer.",
            "Super Brass Industries treats all technical submissions as strictly confidential and executes mutual Non-Disclosure Agreements (NDAs) upon request prior to reviewing proprietary drawings.",
        ],
    },
    {
        id: "warranty-liability",
        number: "08",
        title: "Warranty, Non-Conformance & Limitation of Liability",
        paragraphs: [
            "We warrant that supplied components conform to the agreed material grade and approved drawing specifications at the time of dispatch. Claims regarding dimensional non-conformance or transit shortage must be submitted in writing within 30 days of delivery with supporting inspection data and lot numbers.",
            "Our maximum liability for any verified non-conforming lot is strictly limited to replacement, rework, or credit of the invoiced value of the affected components. In no event shall either party be liable for indirect, incidental, or consequential assembly downtime damages.",
        ],
    },
    {
        id: "governing-law",
        number: "09",
        title: "Governing Law & Dispute Resolution",
        paragraphs: [
            "These Terms and all commercial transactions with Super Brass Industries shall be governed by and construed in accordance with the laws of India. Both parties agree to attempt amicable commercial resolution first; any unresolved disputes shall be subject to the exclusive jurisdiction of the competent courts in Jamnagar, Gujarat, India.",
        ],
    },
];

export default async function TermsPage({ params }: TermsPageProps) {
    const { locale } = await params;

    const schemas = [
        buildWebPageSchema(
            "WebPage",
            "Terms of Service",
            "Commercial terms governing RFQ submissions, custom CNC brass manufacturing, quality verification, and international OEM deliveries.",
            "/terms",
            locale
        ),
        buildBreadcrumbSchema(
            [
                { name: "Home", path: "/" },
                { name: "Terms of Service", path: "/terms" },
            ],
            locale
        ),
    ];

    return (
        <>
            <JsonLd data={schemas} />
            <LegalDocumentLayout
                eyebrow="Legal & Commercial Terms"
                title="Terms of Service"
                subtitle="Commercial terms governing RFQ submissions, custom CNC brass manufacturing, quality verification, and international OEM deliveries."
                effectiveDate="November 2026"
                documentCode="SBI-TOS-2026"
                summaryNote="These Terms of Service outline the standard commercial and engineering framework between Super Brass Industries (Jamnagar, India) and our global OEM customers, covering quotation validity, drawing tolerances, NDA confidentiality, and export delivery terms."
                sections={TERMS_SECTIONS}
                crossLink={{
                    label: "Read Privacy Policy",
                    href: "/privacy-policy",
                }}
            />
        </>
    );
}
