

import { ClipboardCheck, Compass, HardHat, CheckCircle2, LucideIcon, Lightbulb, Zap, User, TrendingUp, MousePointer2, ShieldCheck, Globe, PieChart, Bell, Users, Home, Building2, Hammer, ClipboardList, Ruler, PaintBucket } from "lucide-react";
import { IntegrationItem, ProcessStep, Project, ServiceItem, Testimonial } from "./interface";

export const navItems = ["Home", "Features", "Pricing", "About", "Blogs"];

export const heroVideo = {
    src: "/hero-timelapse.mp4",
    alt: "Time-lapse of a BuildVox construction site in progress",
};

export const backgroundVideo = {
    src: "/background.mp4",
    alt: "Backgriund video of a BuildVox construction site in progress"
}


export const steps: ProcessStep[] = [
    {
        id: 1,
        label: "Consultation & site visit",
        icon: ClipboardCheck,
        heading: "Consultation & Site Assessment",
        subheading: "We start by understanding your vision — our experts visit your site to assess feasibility, terrain, and requirements before any groundwork begins.",
        list: [
            "Free on-site evaluation and consultation",
            "Detailed feasibility and cost estimation",
            "Clear project timeline and scope"
        ],
        imgSrc: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80"
    },
    {
        id: 2,
        label: "Design & planning",
        icon: Compass,
        heading: "Architectural Design & Planning",
        subheading: "Our architects and engineers craft detailed blueprints tailored to your vision, ensuring structural integrity and regulatory compliance from day one.",
        list: [
            "Custom architectural blueprints",
            "3D visualization of your project",
            "Permit and compliance handling"
        ],
        imgSrc: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80"
    },
    {
        id: 3,
        label: "Construction & execution",
        icon: HardHat,
        heading: "Construction & Build Execution",
        subheading: "Our skilled crews bring the design to life using quality materials and proven techniques, with rigorous safety and quality checks at every stage.",
        list: [
            "Certified and experienced crews on-site",
            "Real-time progress tracking updates",
            "Strict quality and safety standards"
        ],
        imgSrc: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1200&q=80"
    },
    {
        id: 4,
        label: "Final inspection & handover",
        icon: CheckCircle2,
        heading: "Inspection & Project Handover",
        subheading: "Before handover, we conduct a thorough final inspection to ensure every detail meets our standards — and yours — for a build built to last.",
        list: [
            "Comprehensive final quality inspection",
            "Post-construction warranty support",
            "On-time, on-budget project delivery"
        ],
        imgSrc: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1200&q=80"
    }
];


export const tags = [
    "Expert Craftsmanship",
    "On-Time Delivery",
    "Safety First",
    "Sustainable Building",
    "Trusted Partnerships",
];

export const benefits: Array<{ title: string; description: string; icon: LucideIcon }> = [
    {
        title: "Expert project planning",
        description: "Get detailed timelines and resource plans to keep your build on schedule and on budget.",
        icon: Lightbulb
    },
    {
        title: "Fast and efficient execution",
        description: "Skilled crews and streamlined workflows keep every project moving without unnecessary delays.",
        icon: Zap
    },
    {
        title: "Tailored to your vision",
        description: "Customize layouts, materials, and finishes based on your unique project requirements.",
        icon: User
    },
    {
        title: "Maximum build efficiency",
        description: "Reduce material waste and optimize labor with smart scheduling and resource management.",
        icon: TrendingUp
    },
    {
        title: "Simple and transparent process",
        description: "Enjoy a clear, easy-to-follow process that makes managing your project stress-free.",
        icon: MousePointer2
    },
    {
        title: "Uncompromising job site safety",
        description: "Your team and property are protected with rigorous safety standards and certified protocols.",
        icon: ShieldCheck
    },
    {
        title: "Nationwide network",
        description: "Access trusted suppliers and subcontractors from a wide network of vetted partners.",
        icon: Globe
    },
    {
        title: "Detailed project reporting",
        description: "Get in-depth progress reports and visualizations that matter most to your project goals.",
        icon: PieChart
    },
    {
        title: "Instant project alerts",
        description: "Stay ahead with real-time notifications about milestones, delays, or budget changes.",
        icon: Bell
    },
    {
        title: "Collaborative building",
        description: "Coordinate seamlessly with architects, contractors, and stakeholders throughout the project.",
        icon: Users
    },
];

export const metrics = [
    {
        number: 250,
        suffix: "+",
        title: "Projects Completed",
        description: "Delivering hundreds of residential and commercial builds with precision every year.",
    },
    {
        number: 98,
        suffix: "%",
        title: "On-time project delivery",
        description: "Clients rely on our schedules and rarely face delays thanks to careful planning.",
    },
    {
        number: 15,
        suffix: "M+",
        title: "Sq. ft. constructed",
        description: "Trusted by developers and homeowners to build spaces that stand the test of time.",
    },
];


export const testimonials: Testimonial[] = [
    {
        id: 1,
        text: "BuildVertex completely transformed our office renovation. Their attention to detail and communication throughout the project was outstanding.",
        name: "Michael Reynolds",
        role: "Operations Director, Reynolds Corp",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop",
    },
    {
        id: 2,
        text: "The project management was incredibly precise. They kept our home build on schedule and on budget from foundation to final walkthrough.",
        name: "Sarah Jenkins",
        role: "Homeowner",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
    },
    {
        id: 3,
        text: "I used to dread construction projects, but BuildVertex made it seamless. Their crew was professional and the quality of work exceeded expectations.",
        name: "Daniel Carter",
        role: "Restaurant Owner",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop",
    },
    {
        id: 4,
        text: "The transparency throughout our warehouse build was a lifesaver. Every update was clear, and the final structure exceeded our specifications.",
        name: "Emily Watson",
        role: "Supply Chain Manager",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop",
    },
    {
        id: 5,
        text: "Safety was our top priority, and BuildVertex delivered. Their site protocols gave us confidence throughout the entire commercial build.",
        name: "James Wilson",
        role: "Facilities Director",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop",
    },
];

export const leftIntegrations: IntegrationItem[] = [
    {
        id: "procore",
        name: "Procore",
        description: "Manage projects end-to-end",
        icon: "https://cdn.jiro.build/Amox/All%20Images/Procore-icon-01.png",
    },
    {
        id: "autocad",
        name: "AutoCAD",
        description: "Precision design & drafting",
        icon: "https://cdn.jiro.build/Amox/All%20Images/AutoCAD-icon-02.png",
    },
    {
        id: "bluebeam",
        name: "Bluebeam",
        description: "Markup blueprints digitally",
        icon: "https://cdn.jiro.build/Amox/All%20Images/Bluebeam-icon-03.png",
    },
    {
        id: "trimble",
        name: "Trimble",
        description: "On-site surveying & mapping",
        icon: "https://cdn.jiro.build/Amox/All%20Images/Trimble-icon-04.png",
    },
];

export const rightIntegrations: IntegrationItem[] = [
    {
        id: "buildingconnected",
        name: "BuildingConnected",
        description: "Streamlined bid management",
        icon: "https://cdn.jiro.build/Amox/All%20Images/BuildingConnected-icon-05.png",
    },
    {
        id: "sage",
        name: "Sage 300",
        description: "Construction accounting",
        icon: "https://cdn.jiro.build/Amox/All%20Images/Sage-icon-06.png",
    },
    {
        id: "autodesk",
        name: "Autodesk Construction Cloud",
        description: "Connected project data",
        icon: "https://cdn.jiro.build/Amox/All%20Images/Autodesk-icon-07.png",
    },
    {
        id: "plangrid",
        name: "PlanGrid",
        description: "Real-time field reporting",
        icon: "https://cdn.jiro.build/Amox/All%20Images/PlanGrid-icon-08.png",
    },
];






export const leftServices: ServiceItem[] = [
    {
        id: "residential",
        name: "Residential Construction",
        description: "Custom homes built to last",
        icon: Home,
    },
    {
        id: "commercial",
        name: "Commercial Builds",
        description: "Offices, retail & warehouses",
        icon: Building2,
    },
    {
        id: "renovation",
        name: "Renovation & Remodeling",
        description: "Transform existing spaces",
        icon: Hammer,
    },
    {
        id: "project-management",
        name: "Project Management",
        description: "On-time, on-budget delivery",
        icon: ClipboardList,
    },
];

export const rightServices: ServiceItem[] = [
    {
        id: "structural",
        name: "Structural Engineering",
        description: "Safe, code-compliant design",
        icon: Ruler,
    },
    {
        id: "interior",
        name: "Interior Finishing",
        description: "Detailed final touches",
        icon: PaintBucket,
    },
    {
        id: "design",
        name: "Architectural Design",
        description: "Blueprints tailored to you",
        icon: Compass,
    },
    {
        id: "site-prep",
        name: "Site Preparation",
        description: "Groundwork done right",
        icon: HardHat,
    },
];


export const projects: Project[] = [
    {
        id: 1,
        title: "Maple Ridge Residence",
        category: "Residential",
        location: "Austin, TX",
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    },
    {
        id: 2,
        title: "Harborview Office Tower",
        category: "Commercial",
        location: "Seattle, WA",
        image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
    },
    {
        id: 3,
        title: "Cedar Grove Renovation",
        category: "Renovation",
        location: "Portland, OR",
        image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80",
    },
    {
        id: 4,
        title: "Lakeside Warehouse Complex",
        category: "Industrial",
        location: "Denver, CO",
        image: "https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?auto=format&fit=crop&w=1200&q=80",
    },
    {
        id: 5,
        title: "Willow Park Community Center",
        category: "Commercial",
        location: "Nashville, TN",
        image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1200&q=80",
    },

];