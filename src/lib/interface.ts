import { LucideIcon } from "lucide-react";

export interface FeatureCardProps {
    brandName: string;
    description: string;
    percentage: number;
    statLabel: string;
    bgColor: string;
    delay?: number;
}

export interface ProcessStep {
    id: number;
    label: string;
    icon: LucideIcon;
    heading: string;
    subheading: string;
    list: string[];
    imgSrc: string;
}

export interface BenefitItemProps {
    title: string;
    description: string;
    icon: LucideIcon;
    delay?: number;
}

export interface CounterProps {
    value: number;
    suffix: string;
}

export interface Testimonial {
    id: number;
    text: string;
    name: string;
    role: string;
    avatar: string;
}

export interface PricingPlan {
    name: string;
    description: string;
    monthlyPrice: number;
    yearlyPrice: number;
    features: string[];
}

export interface IntegrationItem {
    id: string;
    name: string;
    description: string;
    icon: string;
}

export interface BlogCardProps {
    image: string;
    date: string;
    title: string;
    description: string;
    tags: string[];
    imageTop?: boolean;
    delay?: number;
}


export interface CTAButtonProps {
    text: string;
    variant?: 'primary' | 'secondary';
}


export interface ServiceItem {
    id: string;
    name: string;
    description: string;
    icon: LucideIcon;
}


export interface Project {
    id: number;
    title: string;
    category: string;
    location: string;
    image: string;
}

export interface FaqItem {
    question: string;
    answer: string;
}
