import {
    CheckCircle2,
    LucideIcon,
    Lightbulb,
    ShieldCheck,
    Clock3,
    BadgeCheck,
    Users,
} from "lucide-react";

import {
    FaqItem,
    Project,
    Testimonial,
} from "./interface";

/* -------------------------------------------------------------------------- */
/* Navigation                                                                 */
/* -------------------------------------------------------------------------- */

export const navItems = [
    "Home",
    "Services",
    "Projects",
    "About",
    "Process",
];


/* -------------------------------------------------------------------------- */
/* Hero                                                                       */
/* -------------------------------------------------------------------------- */

export const heroVideo = {
    src: "/hero-timelapse.mp4",
    alt: "Time-lapse of a construction project in progress",
};

export const backgroundVideo = {
    src: "/background.mp4",
    alt: "Construction site background video",
};

export const heroServices = [
    "Residential Construction",
    "Commercial Construction",
    "Industrial Development",
    "Renovation & Remodeling",
    "Infrastructure Development",
    "Turnkey Construction",
    "Interior & Exterior Works",
    "Project Planning & Management",
]


/* -------------------------------------------------------------------------- */
/* Trust / Brand Tags                                                         */
/* -------------------------------------------------------------------------- */

export const tags = [
    "Expert Craftsmanship",
    "On-Time Delivery",
    "Safety First",
    "Quality Materials",
    "Trusted Partnerships",
];


/* -------------------------------------------------------------------------- */
/* Company Metrics                                                            */
/* -------------------------------------------------------------------------- */

export const metric = [
    {
        value: 250,
        suffix: "+",
        eyebrow: "PROJECTS",
        label: "Projects completed",
        description:
            "From initial planning to final execution, every project is built with precision and purpose.",
        highlights: ["Planning", "Execution"],
        bgColor: "#D2DDEA",
    },
    {
        value: 98,
        suffix: "%",
        eyebrow: "CLIENT TRUST",
        label: "Client satisfaction",
        description:
            "Strong relationships built through reliable delivery, clear communication, and quality workmanship.",
        highlights: ["Reliable delivery", "Quality focused"],
        bgColor: "#EBE3D2",
    },
    {
        value: 15,
        suffix: "+",
        eyebrow: "EXPERIENCE",
        label: "Years of experience",
        description:
            "Industry knowledge and hands-on expertise brought to every project, big or small.",
        highlights: ["Proven expertise", "Industry insight"],
        bgColor: "#D4E5CD",
    },
];

/* -------------------------------------------------------------------------- */
/* Services                                                                   */
/* -------------------------------------------------------------------------- */

export const highlights = [
    {
        stat: "18+",
        label: "Years in practice",
        description:
            "Two decades spent refining how we plan, build, and hand over spaces our clients trust for the long term.",
    },
    {
        stat: "120+",
        label: "Disciplines mastered",
        description:
            "From structural engineering to interior finishing, every phase is handled in-house by specialists, not subcontracted guesswork.",
    },
    {
        stat: "0",
        label: "Compromises on quality",
        description:
            "Every material, joint, and finish is signed off against our own standard before it ever reaches a client walkthrough.",
    },
];


/* -------------------------------------------------------------------------- */
/* Services                                                                   */
/* -------------------------------------------------------------------------- */

export const services = [
    {
        title: 'Building Construction',
        category: 'OUR SERVICES',
        desc: 'Comprehensive execution from foundation to structural completion.',
        image: 'https://images.unsplash.com/photo-1512207736890-6ffed8a84e8d?w=1200&auto=format&fit=crop&q=80',
    },
    {
        title: 'Architecture Design',
        category: 'OUR SERVICES',
        desc: 'Visionary blueprints and structural space optimization.',
        image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&auto=format&fit=crop&q=80',
    },
    {
        title: 'Building Renovation',
        category: 'OUR SERVICES',
        desc: 'Retrofitting and modernizing spaces with precision.',
        image: 'https://images.unsplash.com/photo-1634586648651-f1fb9ec10d90?w=1200&auto=format&fit=crop&q=80',
    },
    {
        title: 'Building Maintenance',
        category: 'OUR SERVICES',
        desc: 'Ongoing facility preservation, inspection, and upkeep.',
        image: 'https://images.unsplash.com/photo-1581094288338-2314dddb7ece?w=800&auto=format&fit=crop&q=80',
    },
];

/* -------------------------------------------------------------------------- */
/* Why Choose Us                                                              */
/* -------------------------------------------------------------------------- */

export const benefits: Array<{
    title: string;
    description: string;
    icon: LucideIcon;
}> = [
        {
            title: "Expert project planning",
            description:
                "Detailed planning, realistic timelines, and careful coordination keep every project on track.",
            icon: Lightbulb,
        },
        {
            title: "Quality craftsmanship",
            description:
                "Experienced professionals and carefully selected materials ensure quality at every stage.",
            icon: BadgeCheck,
        },
        {
            title: "Transparent communication",
            description:
                "Clear updates, straightforward expectations, and open communication throughout your build.",
            icon: Users,
        },
        {
            title: "Reliable delivery",
            description:
                "We manage schedules, resources, and site activities carefully to minimize unnecessary delays.",
            icon: Clock3,
        },
        {
            title: "Safety first",
            description:
                "Strict safety practices help protect our people, your property, and everyone on site.",
            icon: ShieldCheck,
        },
        {
            title: "Built around your vision",
            description:
                "Every project is approached around your requirements, priorities, and long-term goals.",
            icon: CheckCircle2,
        },
    ];


/* -------------------------------------------------------------------------- */
/* Construction Process                                                       */
/* -------------------------------------------------------------------------- */

export const defaultSteps = [
    {
        id: 1,
        heading: "Consultation & Site Assessment",
        subheading:
            "We begin by understanding your vision, requirements, site conditions, and project goals.",
        bgClass: "bg-[#E6EDE8]", // Soft sage green
    },
    {
        id: 2,
        heading: "Design & Project Planning",
        subheading:
            "Our team develops a clear plan for your project, from design and documentation to scheduling and preparation.",
        bgClass: "bg-[#EFECE6]", // Soft warm sand/beige
    },
    {
        id: 3,
        heading: "Construction & Execution",
        subheading:
            "Our experienced team brings the plan to life with careful execution, quality materials, and consistent site supervision.",
        bgClass: "bg-[#F2ECE9]", // Soft muted blush/taupe
    },
    {
        id: 4,
        heading: "Final Inspection & Handover",
        subheading:
            "Before handover, we carefully inspect the completed work and make sure every detail meets the agreed standards.",
        bgClass: "bg-[#EAEAF3]", // Soft muted lavender/blue-gray
    },
];
/* -------------------------------------------------------------------------- */
/* Projects                                                                   */
/* -------------------------------------------------------------------------- */

export const projects: Project[] = [
    {
        id: 1,
        title: "Maple Ridge Residence",
        category: "Residential",
        location: "Austin, TX",
        image:
            "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    },
    {
        id: 2,
        title: "Harborview Office Tower",
        category: "Commercial",
        location: "Seattle, WA",
        image:
            "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
    },
    {
        id: 3,
        title: "Cedar Grove Renovation",
        category: "Renovation",
        location: "Portland, OR",
        image:
            "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80",
    },
    {
        id: 4,
        title: "Lakeside Warehouse Complex",
        category: "Industrial",
        location: "Denver, CO",
        image:
            "https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?auto=format&fit=crop&w=1200&q=80",
    },
    {
        id: 5,
        title: "Willow Park Community Center",
        category: "Commercial",
        location: "Nashville, TN",
        image:
            "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1200&q=80",
    },
];

/* -------------------------------------------------------------------------- */
/* Company Testimonial Metrics                                                            */
/* -------------------------------------------------------------------------- */


export const metrics = [
    {
        number: 100,
        suffix: "%",
        title: "Quality Focus",
        description:
            "Every stage of construction is reviewed carefully to maintain the standards our clients expect.",
    },
    {
        number: 24,
        suffix: "/7",
        title: "Project Support",
        description:
            "Stay connected with our team throughout your project with clear communication and timely updates.",
    },
    {
        number: 4,
        suffix: "x",
        title: "Quality Checks",
        description:
            "Key construction stages are reviewed multiple times to help ensure consistency and lasting results.",
    },
];


/* -------------------------------------------------------------------------- */
/* Testimonials                                                               */
/* -------------------------------------------------------------------------- */

export const testimonials: Testimonial[] = [
    {
        id: 1,
        text:
            "BuildVertex completely transformed our office renovation. Their attention to detail and communication throughout the project was outstanding.",
        name: "Michael Reynolds",
        role: "Operations Director, Reynolds Corp",
        avatar:
            "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop",
    },
    {
        id: 2,
        text:
            "The project management was incredibly precise. They kept our home build on schedule and on budget from foundation to final walkthrough.",
        name: "Sarah Jenkins",
        role: "Homeowner",
        avatar:
            "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
    },
    {
        id: 3,
        text:
            "I used to dread construction projects, but BuildVertex made it seamless. Their crew was professional and the quality of work exceeded expectations.",
        name: "Daniel Carter",
        role: "Restaurant Owner",
        avatar:
            "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop",
    },
    {
        id: 4,
        text:
            "The transparency throughout our warehouse build was a lifesaver. Every update was clear, and the final structure exceeded our specifications.",
        name: "Emily Watson",
        role: "Supply Chain Manager",
        avatar:
            "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop",
    },
    {
        id: 5,
        text:
            "Safety was our top priority, and BuildVertex delivered. Their site protocols gave us confidence throughout the entire commercial build.",
        name: "James Wilson",
        role: "Facilities Director",
        avatar:
            "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop",
    },
];

/* -------------------------------------------------------------------------- */
/* FAQ                                                               */
/* -------------------------------------------------------------------------- */
export const faqs: FaqItem[] = [
    {
        question: "How long does a typical build take, from signing to handover?",
        answer:
            "Most residential projects run 4–9 months and commercial builds 8–18 months, depending on scope and site conditions. You'll get a phase-by-phase schedule during planning, with dated milestones we track and report against every week.",
    },
    {
        question: "Do you handle permits, approvals, and inspections?",
        answer:
            "Yes. Our team prepares drawings, files the paperwork, and coordinates every inspection with local authorities. You're kept in the loop on status, but you won't need to sit in a permit office yourself.",
    },
    {
        question: "What's actually included in the quoted price?",
        answer:
            "Labor, materials, permits, equipment, and site management are itemized in every quote — nothing is bundled into a vague lump sum. Anything not yet decided, like fixture allowances, is flagged clearly so there are no surprises later.",
    },
    {
        question: "What happens if we want to change something mid-build?",
        answer:
            "Change requests are common and expected. We document the request, price the impact on cost and schedule, and get your written sign-off before any work proceeds — so the budget never moves without your knowledge.",
    },
    {
        question: "How do you manage quality control and site safety?",
        answer:
            "Every phase closes with a checklist sign-off before the next begins, and a site supervisor is on-site daily. All crews follow OSHA-aligned safety protocols, with toolbox talks and equipment checks logged each morning.",
    },
    {
        question: "Is the completed work covered by a warranty?",
        answer:
            "Structural work carries a 10-year warranty, and workmanship on finishes is covered for 2 years. Manufacturer warranties on fixtures and systems are transferred directly to you at handover, with documentation filed for your records.",
    },
    {
        question: "Can you build from our architect's existing drawings?",
        answer:
            "Absolutely. We regularly build from third-party designs, reviewing them for constructability and code compliance before breaking ground. If you don't have a design team yet, ours can take it from concept through construction drawings.",
    },
    {
        question: "How will we know what's happening on site each week?",
        answer:
            "You get a standing weekly update with photos, schedule status, and any decisions pending from you. For active builds, we can also set up site walkthroughs at any milestone you'd like to see in person.",
    },
];