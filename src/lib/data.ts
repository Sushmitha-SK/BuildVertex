import {
    ClipboardCheck,
    Compass,
    HardHat,
    CheckCircle2,
    LucideIcon,
    Lightbulb,
    ShieldCheck,
    Clock3,
    BadgeCheck,
    Users,
    Home,
    Building2,
    Hammer,
    ClipboardList,
    Ruler,
    PaintBucket,
} from "lucide-react";

import {
    ProcessStep,
    Project,
    ServiceItem,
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

export const steps: ProcessStep[] = [
    {
        id: 1,
        label: "Consultation & site visit",
        icon: ClipboardCheck,
        heading: "Consultation & Site Assessment",
        subheading:
            "We begin by understanding your vision, requirements, site conditions, and project goals.",
        list: [
            "Initial consultation and site visit",
            "Project feasibility assessment",
            "Scope, budget, and timeline discussion",
        ],
        imgSrc:
            "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80",
    },
    {
        id: 2,
        label: "Design & planning",
        icon: Compass,
        heading: "Design & Project Planning",
        subheading:
            "Our team develops a clear plan for your project, from design and documentation to scheduling and preparation.",
        list: [
            "Architectural and structural planning",
            "Detailed project documentation",
            "Approvals and compliance coordination",
        ],
        imgSrc:
            "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80",
    },
    {
        id: 3,
        label: "Construction & execution",
        icon: HardHat,
        heading: "Construction & Execution",
        subheading:
            "Our experienced team brings the plan to life with careful execution, quality materials, and consistent site supervision.",
        list: [
            "Experienced construction professionals",
            "Regular progress monitoring",
            "Strict quality and safety standards",
        ],
        imgSrc:
            "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1200&q=80",
    },
    {
        id: 4,
        label: "Final inspection & handover",
        icon: CheckCircle2,
        heading: "Final Inspection & Handover",
        subheading:
            "Before handover, we carefully inspect the completed work and make sure every detail meets the agreed standards.",
        list: [
            "Comprehensive final inspection",
            "Final corrections and quality checks",
            "Project handover and support",
        ],
        imgSrc:
            "https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1200&q=80",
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