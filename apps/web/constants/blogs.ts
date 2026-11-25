export interface BlogSection {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
}

export interface BlogPost {
    slug: string;
    title: string;
    excerpt: string;
    date: string;
    readTime: string;
    category: string;
    author: {
        name: string;
        role: string;
    };
    image: string;
    keyTakeaway: string;
    sections: BlogSection[];
}

export const BLOG_POSTS: BlogPost[] = [
    {
        slug: "cw614n-vs-c36000-vs-is-319-selecting-the-optimal-free-cutting-brass-alloy",
        title: "CW614N vs. C36000 vs. IS 319: Selecting the Optimal Free-Cutting Brass Alloy",
        excerpt:
            "A metallurgical comparison of European, American, and Indian free-machining brass grades for high-speed CNC turning, thread integrity, and export compliance.",
        date: "Nov 18, 2026",
        readTime: "6 min read",
        category: "Metallurgy",
        author: {
            name: "Engineering Desk",
            role: "Super Brass Industries, Jamnagar",
        },
        image: "/about/vision-brass.jpg",
        keyTakeaway:
            "Matching regional alloy standards (EN CW614N, ASTM C36000, IS 319 Type I) early during DFM prevents cycle-time bottlenecks, tool wear spikes, and customs material rejection.",
        sections: [
            {
                heading: "Why Alloy Selection Dictates Unit Economics",
                paragraphs: [
                    "For global OEM buyers sourcing millions of turned brass components annually, raw material accounts for 55% to 70% of finished unit cost. Selecting an over-specified forging alloy where a free-cutting rod suffices drives unnecessary spindle time and tool wear.",
                    "Conversely, substituting an incompatible regional grade without verifying lead dispersion, copper percentage, and cold-workability can cause hairline cracking during knurling, thread rolling, or secondary crimping.",
                ],
                bullets: [
                    "CW614N (CuZn39Pb3): The European benchmark (57–59% Cu, 2.5–3.5% Pb) engineered for automated Swiss-type turning and crisp chip breakage.",
                    "C36000 (Free-Cutting Brass): The North American ASTM B16 standard (60–63% Cu) offering superior machinability ratings (100% baseline) and clean thread finishes.",
                    "IS 319 Type I / Type II: Indian standards widely extruded in Jamnagar continuous foundries, offering close compositional parity with BS 249 and DIN 17660.",
                ],
            },
            {
                heading: "Machinability, Knurling & Thread Integrity",
                paragraphs: [
                    "Finely dispersed lead globules act as microscopic chip breakers and internal lubricants at the cutting edge. This enables spindle speeds exceeding 4,500 RPM on multi-axis CNC and Traub setups while holding ±0.005 mm tolerances without built-up edge.",
                    "When parts require heavy cold-forming—such as flared pipe sleeves, crimped electrical terminals, or deep axial knurls—moderate lead grades like CW617N or CuZn37 provide higher ductility without sacrificing dimensional consistency.",
                ],
            },
            {
                heading: "Material Traceability & Mill Test Certificates",
                paragraphs: [
                    "Every incoming brass rod lot at Super Brass Industries undergoes optical emission spectrometer (OES) verification before release to the shop floor. Full EN 10204 3.1 chemical composition reports are archived by heat number and supplied alongside export shipments.",
                ],
            },
        ],
    },
    {
        slug: "achieving-0005-mm-concentricity-in-high-volume-cnc-brass-turning",
        title: "Achieving ±0.005 mm Concentricity in High-Volume CNC Brass Turning",
        excerpt:
            "How spindle rigidity, thermal drift compensation, and statistical process control keep tolerances locked across continuous 100,000-piece production runs.",
        date: "Nov 12, 2026",
        readTime: "5 min read",
        category: "CNC Machining",
        author: {
            name: "Production Quality Team",
            role: "CNC & Metrology Division",
        },
        image: "/about/mission-cnc.jpg",
        keyTakeaway:
            "Holding ±0.005 mm at volume relies on guide-bushing alignment, coolant temperature control, and automated SPC offset adjustments—not just end-of-line sorting.",
        sections: [
            {
                heading: "The Reality of Tight-Tolerance Brass Runs",
                paragraphs: [
                    "Hitting a ±0.005 mm tolerance on a single prototype is straightforward. Sustaining that exact concentricity between an internal thread bore and an outer sealing shoulder across 50,000 parts requires disciplined thermal and mechanical control.",
                    "Brass has a relatively high coefficient of thermal expansion (~19–21 × 10⁻⁶ /°C). Uncontrolled cutting fluid temperatures or dull carbide inserts quickly push critical outer diameters toward upper control limits.",
                ],
                bullets: [
                    "Precision ground collets and collet chucks inspected weekly for runout below 0.003 mm.",
                    "Sub-micron offset adjustments driven by hourly optical comparator and air-gauge checks.",
                    "Dedicated finishing passes separated from heavy roughing cuts to eliminate radial deflection.",
                ],
            },
            {
                heading: "In-Process Metrology Over Post-Batch Sorting",
                paragraphs: [
                    "Quality cannot be inspected into a part after machining finishes. Our shop floor pairs each turning cell with calibrated digital micrometers, thread Go/No-Go ring & plug gauges, and profile projectors so operators catch tool-wear trends before a single out-of-spec component is produced.",
                ],
            },
        ],
    },
    {
        slug: "designing-knurled-brass-inserts-for-maximum-pull-out-torque-in-thermoplastics",
        title: "Designing Knurled Brass Inserts for Maximum Pull-Out Torque in Thermoplastics",
        excerpt:
            "Engineering guidelines on opposing helical knurls, undercut grooves, and bore wall thickness for ultrasonic, heat-staking, and injection-moulded assemblies.",
        date: "Nov 04, 2026",
        readTime: "7 min read",
        category: "Engineering Design",
        author: {
            name: "DFM Engineering Group",
            role: "Fasteners & Inserts Unit",
        },
        image: "/categories/Brass Insert.webp",
        keyTakeaway:
            "Opposing 30° diagonal knurl bands separated by a deep radial undercut resist both axial pull-out and rotational torque-out far better than straight knurls alone.",
        sections: [
            {
                heading: "Why Straight Knurls Fail Under Axial Load",
                paragraphs: [
                    "A purely straight axial knurl resists rotational spin well, but offers minimal mechanical locking against axial pull-out forces when a fastener is tightened to spec. In glass-filled nylon (PA66-GF30) or ABS housings, molten resin must flow into horizontal undercuts to anchor the insert.",
                ],
                bullets: [
                    "Diamond & Opposing Helical Bands: Distribute shear stress across opposing 30°–45° knurl angles.",
                    "Center Annular Groove: Creates a solid collar of cured polymer that blocks axial extraction.",
                    "Lead-In Pilot Diameter: Ensures self-centering alignment during automated robotic pick-and-place or ultrasonic insertion.",
                ],
            },
            {
                heading: "Preventing Polymer Flash in Internal Threads",
                paragraphs: [
                    "For moulded-in inserts, loose outer-diameter tolerances or shallow chamfers let molten plastic seep onto the core pin and foul internal threads. Holding tight I/D limits after tapping and adding a blind closed-end or stepped shoulder eliminates costly post-moulding re-tapping.",
                ],
            },
        ],
    },
    {
        slug: "rohs-reach-compliance-transitioning-global-supply-chains-to-lead-free-brass",
        title: "RoHS & REACH Compliance: Transitioning Global Supply Chains to Lead-Free Brass",
        excerpt:
            "Navigating EU RoHS exemption renewals, California Prop 65, and machining strategies for low-lead and eco-brass alloys like CW510L and C27450.",
        date: "Oct 26, 2026",
        readTime: "5 min read",
        category: "Compliance",
        author: {
            name: "Quality & Regulatory Affairs",
            role: "Super Brass Industries",
        },
        image: "/all-products.webp",
        keyTakeaway:
            "Lead-free brass alloys (<0.1% Pb) require specialized chip-breaker tool geometries and lower feed rates, making early supplier capability qualification essential.",
        sections: [
            {
                heading: "Understanding RoHS Exemption 6(c) & Potable Water Rules",
                paragraphs: [
                    "Historically, European RoHS Exemption 6(c) permitted up to 4% lead by weight in copper alloys to maintain high-speed machinability. However, medical devices, potable water valves, and consumer electronics OEMs increasingly mandate strict <0.1% Pb (lead-free) alloys to future-proof product compliance.",
                ],
                bullets: [
                    "CW510L (CuZn42): High-zinc lead-free brass offering good machinability via fine beta-phase structure.",
                    "C27450 / Silicon Eco-Brass: Engineered for potable plumbing fittings requiring dezincification resistance (DZR).",
                    "Segregated Scrap & Tooling Lines: Prevents cross-contamination between leaded and lead-free production batches.",
                ],
            },
            {
                heading: "How We Keep Lead-Free Brass Cost-Competitive",
                paragraphs: [
                    "Lead-free brass generates longer stringy chips and higher cutting forces. At Super Brass Industries, we run dedicated high-pressure oil coolant jets, positive-rake coated carbide inserts, and peck-drilling cycles to preserve tool life and deliver competitive export pricing.",
                ],
            },
        ],
    },
    {
        slug: "electro-nickel-vs-tin-vs-passivation-surface-finishes-for-switchgear-terminals",
        title: "Electro-Nickel vs. Tin vs. Passivation: Surface Finishes for Switchgear & Terminals",
        excerpt:
            "Choosing the right plating chemistry and micron thickness to balance contact resistance, solderability, galvanic corrosion protection, and cost.",
        date: "Oct 19, 2026",
        readTime: "6 min read",
        category: "Surface Finishing",
        author: {
            name: "Surface Treatment Specialist",
            role: "Electrical Components Division",
        },
        image: "/categories/Brass Electrical Terminal.webp",
        keyTakeaway:
            "Bright tin plating excels for low-resistance crimping and solderability, while 5–8 µm electro-nickel provides superior wear and oxidation resistance at elevated temperatures.",
        sections: [
            {
                heading: "Matching Plating Chemistry to Electrical Duty",
                paragraphs: [
                    "Bare brass oxidizes gradually in humid or industrial sulfur atmospheres, increasing contact resistance at switchgear busbars and terminal blocks. Selecting the proper plating prevents thermal hotspots and premature connector failure.",
                ],
                bullets: [
                    "Bright / Matte Tin (3–8 µm): Low contact resistance, excellent solderability, and cost-effective protection against galvanic corrosion with copper conductors.",
                    "Electro-Nickel (2–8 µm): High hardness, tarnish resistance up to 250°C, and durability under repeated mating cycles.",
                    "Ultrasonic Degreasing & Benzotriazole Passivation: Ideal when natural brass conductivity is desired with multi-month shelf-life protection.",
                ],
            },
            {
                heading: "Thread Allowance Before Plating",
                paragraphs: [
                    "Electroplating adds thickness radially—meaning an internal thread shrinks in pitch diameter while an external thread grows. For tight 6g/6H fits, we machine threads pre-compensated for the specified plating micron build-up, then verify with post-plate Go/No-Go gauges.",
                ],
            },
        ],
    },
    {
        slug: "how-to-prepare-2d-prints-and-3d-step-files-for-rapid-24-hour-oem-quotations",
        title: "How to Prepare 2D Prints and 3D STEP Files for Rapid 24-Hour OEM Quotations",
        excerpt:
            "A practical procurement checklist covering GD&T callouts, thread classes, annual volume tiers, and packaging requirements to speed up RFQ turnaround.",
        date: "Oct 10, 2026",
        readTime: "4 min read",
        category: "OEM Procurement",
        author: {
            name: "Export Sales & Estimating",
            role: "Super Brass Industries",
        },
        image: "/sectors/automobile.png",
        keyTakeaway:
            "Providing a native 3D STEP model paired with a toleranced 2D PDF drawing and target annual volume enables accurate tooling and cycle-time quotes within 24 hours.",
        sections: [
            {
                heading: "Why 3D Models Alone Aren't Enough",
                paragraphs: [
                    "While a 3D STEP or IGES file defines nominal geometry for CAM programming, it omits critical engineering intent: tight tolerances versus general ISO 2768-mK limits, thread pitch classes, knurl patterns, and surface plating thickness.",
                ],
                bullets: [
                    "Pair .STEP / .IGES files with a 2D .PDF drawing marking critical-to-quality (CTQ) dimensions.",
                    "Specify acceptable equivalent material grades (e.g., 'C36000 or CW614N equivalent') to optimize raw rod sourcing.",
                    "Include prototype quantity alongside projected annual volume (EAU) so we can quote both CNC and high-speed Traub economics.",
                    "Clarify export packing needs: bulk poly-lined cartons, VCI anti-tarnish bags, or barcoded palletized trays.",
                ],
            },
            {
                heading: "Mutual Confidentiality From First Contact",
                paragraphs: [
                    "Every RFQ submitted to Super Brass Industries is treated as strictly confidential. We execute mutual NDAs prior to reviewing proprietary drawings and retain all CAD files on isolated internal servers.",
                ],
            },
        ],
    },
];

export function getBlogBySlug(slug: string): BlogPost | undefined {
    return BLOG_POSTS.find((post) => post.slug === slug);
}
