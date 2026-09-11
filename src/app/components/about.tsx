"use client";

import React, { useState } from "react";
import { motion, type Variants } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const containerVariants: Variants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.15,
            delayChildren: 0.1,
        },
    },
};

const fadeUp: Variants = {
    hidden: { opacity: 0, y: 28 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.7, ease: "easeOut" },
    },
};

const fadeIn: Variants = {
    hidden: { opacity: 0, scale: 0.96 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: { duration: 0.8, ease: "easeOut" },
    },
};

const highlights = [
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

export default function About({ className }: { className?: string }) {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <section
            className={
                "relative w-full bg-background py-24 lg:py-32 overflow-hidden " +
                (className || "")
            }
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                    variants={containerVariants}
                    className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center"
                >
                    {/* Visual column */}
                    <motion.div
                        variants={fadeIn}
                        className="relative w-full h-125 sm:h-137.5 lg:h-150 order-1"
                    >
                        {/* Primary image — team/project */}
                        <div className="absolute top-0 left-0 w-[82%] h-[78%] rounded-2xl overflow-hidden">
                            <img
                                src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=1200&auto=format&fit=crop"
                                alt="BuildVertex team reviewing plans on an active project site"
                                className="w-full h-full object-cover"
                            />
                        </div>

                        {/* Secondary image — architectural detail */}
                        <div className="absolute bottom-0 right-0 w-[52%] h-[46%] rounded-xl overflow-hidden border-4 border-[#F5F3EF] shadow-[0_20px_45px_-15px_rgba(28,28,26,0.35)]">
                            <img
                                src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=800&auto=format&fit=crop"
                                alt="Close-up of structural joinery detail"
                                className="w-full h-full object-cover"
                            />
                        </div>

                        {/* Floating stat card */}
                        <div className="absolute top-6 right-0 sm:-right-6 flex flex-col gap-1 px-5 py-4 rounded-xl bg-white/90 backdrop-blur-sm border border-[#1C1C1A]/10 shadow-[0_15px_35px_-10px_rgba(28,28,26,0.25)]">
                            <span className="font-onest text-2xl font-semibold text-[#1C1C1A]">
                                500+
                            </span>
                            <span className="font-inter text-xs leading-tight text-[#1C1C1A]/60 max-w-25">
                                Projects delivered on time, every time
                            </span>
                        </div>
                    </motion.div>

                    {/* Text column */}
                    <div className="flex flex-col order-2">
                        <motion.h2
                            variants={fadeUp}
                            className="font-onest text-[34px] sm:text-[42px] lg:text-[48px] font-semibold leading-tight tracking-tight text-[#1C1C1A]"
                        >
                            Built on experience.{" "}
                            <span className="font-playfair italic font-semibold text-[#1C1C1A]/50 tracking-normal">
                                Driven by excellence.
                            </span>
                        </motion.h2>

                        <motion.p
                            variants={fadeUp}
                            className="mt-6 font-inter text-base lg:text-lg leading-relaxed tracking-[-0.2px] text-[#1C1C1A]/70 max-w-125"
                        >
                            BuildVertex started with a single renovation contract and a
                            refusal to cut corners on it. That job led to the next, and the
                            next, until a small crew became a full-service practice trusted
                            with residential, commercial, and industrial work across the
                            region. The scale changed; the standard never did.
                        </motion.p>

                        {/* Divided highlight list */}
                        <motion.div
                            variants={fadeUp}
                            className="mt-10 border-t border-[#1C1C1A]/10"
                        >
                            {highlights.map((item) => (
                                <div
                                    key={item.label}
                                    className="flex items-start gap-6 py-6 border-b border-[#1C1C1A]/10"
                                >
                                    <span className="font-onest text-2xl sm:text-3xl font-semibold text-primary shrink-0 w-16">
                                        {item.stat}
                                    </span>
                                    <div>
                                        <p className="font-inter text-base font-medium text-[#1C1C1A]">
                                            {item.label}
                                        </p>
                                        <p className="font-inter text-sm leading-relaxed text-[#1C1C1A]/60 mt-1 max-w-100">
                                            {item.description}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </motion.div>

                        {/* Animated pill button — More About Us */}
                        <motion.a
                            href="/about"
                            variants={fadeUp}
                            onMouseEnter={() => setIsHovered(true)}
                            onMouseLeave={() => setIsHovered(false)}
                            animate={{
                                paddingLeft: isHovered ? 8 : 24,
                                paddingRight: isHovered ? 24 : 8,
                            }}
                            transition={{
                                duration: 0.5,
                                ease: [0.22, 1, 0.36, 1] as const,
                                opacity: { duration: 0.8 },
                                y: { duration: 0.8 },
                            }}
                            whileTap={{ scale: 0.98 }}
                            className="flex items-center h-[56px] mt-10 min-w-fit w-max bg-primary rounded-full group cursor-pointer transition-colors
                                duration-300 hover:bg-primary overflow-hidden gap-[12px] shadow-[0_8px_32px_rgba(0,0,0,0.12)]"
                        >
                            <motion.div
                                layout="position"
                                style={{ order: isHovered ? 2 : 1 } as React.CSSProperties}
                                transition={{ type: "spring" as const, stiffness: 400, damping: 35 }}
                                className="font-sans text-[18px] font-medium leading-[28px] text-white whitespace-nowrap"
                            >
                                More About Us
                            </motion.div>
                            <motion.div
                                layout="position"
                                style={{ order: isHovered ? 1 : 2 } as React.CSSProperties}
                                transition={{ type: "spring" as const, stiffness: 400, damping: 35 }}
                                className="w-[40px] h-[40px] bg-white rounded-full flex items-center justify-center shrink-0"
                            >
                                <ArrowUpRight className="w-[16px] h-[16px] text-secondary-foreground" />
                            </motion.div>
                        </motion.a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}