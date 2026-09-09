"use client";

import React, { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Sparkles, ArrowUpRight, MapPin } from "lucide-react";
import { projects } from "@/lib/data";

type Project = (typeof projects)[number];

// --- ProjectCard: sticky, scroll-scaled stacking card (same technique as ProjectsSection) ---

function ProjectCard({
    project,
    index,
    total,
}: {
    project: Project;
    index: number;
    total: number;
}) {
    const ref = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "start start"],
    });

    // Cards earlier in the stack shrink slightly more than later ones, so the
    // stack reads front-to-back as the user scrolls past it.
    const targetScale = 1 - (total - 1 - index) * 0.03;
    const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);

    return (
        <div
            ref={ref}
            className="h-[70vh] md:h-[80vh] sticky top-24 md:top-32 flex items-center"
            style={{ top: `${96 + index * 28}px` }}
        >
            <motion.div
                style={{ scale }}
                className="w-full rounded-[32px] sm:rounded-[40px] border border-secondary-foreground/10 bg-white/70 backdrop-blur-md shadow-[0_8px_32px_rgba(4,39,24,0.06)] p-5 sm:p-7 md:p-8 origin-top"
            >
                {/* Top row */}
                <div className="flex items-center justify-between gap-4 flex-wrap mb-6 md:mb-8">
                    <div className="flex items-center gap-4 sm:gap-6 flex-wrap">
                        <span
                            className="text-secondary-foreground/10 font-onest font-semibold leading-none"
                            style={{ fontSize: "clamp(2.5rem, 6vw, 96px)" }}
                        >
                            {String(index + 1).padStart(2, "0")}
                        </span>
                        <div className="flex flex-col gap-1.5">
                            <span className="text-primary uppercase tracking-widest text-xs sm:text-sm font-medium">
                                {project.category}
                            </span>
                            <span className="text-secondary-foreground font-onest font-semibold text-xl sm:text-2xl md:text-3xl tracking-[-0.5px]">
                                {project.title}
                            </span>
                            <span className="flex items-center gap-1.5 text-secondary-foreground/50 text-sm">
                                <MapPin className="w-3.5 h-3.5" />
                                {project.location}
                            </span>
                        </div>
                    </div>
                    <button
                        type="button"
                        className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-secondary-foreground flex items-center justify-center shrink-0 hover:bg-secondary-foreground/90 transition-colors"
                    >
                        <ArrowUpRight className="w-5 h-5 text-white" />
                    </button>
                </div>

                {/* Image */}
                <div className="relative w-full h-[220px] sm:h-[320px] md:h-[420px] rounded-[24px] sm:rounded-[32px] overflow-hidden">
                    <img
                        src={project.image}
                        alt={project.title}
                        loading="lazy"
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                    />
                </div>
            </motion.div>
        </div>
    );
}

// --- Main Component ---

export default function FeaturedProjects({ className }: { className?: string }) {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <section className={"w-full bg-background py-16 md:py-24 lg:py-[120px] flex justify-center " + (className || "")}>
            <div className="w-full max-w-[1440px] px-6 lg:px-[96px]">
                <div className="w-full max-w-[1248px] mx-auto">

                    {/* Header */}
                    <div className="flex flex-col items-start mb-12 md:mb-16">
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary border border-primary/15 mb-6"
                        >
                            <Sparkles className="w-4 h-4 text-primary fill-primary" />
                            <span className="text-primary text-[14px] font-medium font-sans">Featured Projects</span>
                        </motion.div>

                        <motion.h2
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" as const }}
                            className="text-secondary-foreground font-onest text-[32px] sm:text-[42px] md:text-[52px] font-semibold leading-[38px] sm:leading-[48px] md:leading-[58px] tracking-[-1.2px] md:tracking-[-1.8px] max-w-[700px]"
                        >
                            Built by us, <i className="text-secondary-foreground/40">trusted</i> by them
                        </motion.h2>
                    </div>

                    {/* Sticky stacking project cards */}
                    <div className="flex flex-col gap-8 md:gap-10">
                        {projects.map((project, idx) => (
                            <ProjectCard key={project.id} project={project} index={idx} total={projects.length} />
                        ))}
                    </div>

                    {/* CTA */}
                    <div className="flex justify-center mt-14 md:mt-20">
                        <motion.button
                            onMouseEnter={() => setIsHovered(true)}
                            onMouseLeave={() => setIsHovered(false)}
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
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
                            className="flex items-center h-[56px] min-w-fit w-max bg-primary rounded-full group cursor-pointer transition-colors
                                                        duration-300 hover:bg-primary overflow-hidden gap-[12px] shadow-[0_8px_32px_rgba(0,0,0,0.12)]"
                        >
                            <motion.div
                                layout="position"
                                style={{ order: isHovered ? 2 : 1 } as React.CSSProperties}
                                transition={{ type: "spring" as const, stiffness: 400, damping: 35 }}
                                className="font-sans text-[18px] font-medium leading-[28px] text-white whitespace-nowrap"
                            >
                                View all projects
                            </motion.div>
                            <motion.div
                                layout="position"
                                style={{ order: isHovered ? 1 : 2 } as React.CSSProperties}
                                transition={{ type: "spring" as const, stiffness: 400, damping: 35 }}
                                className="w-[40px] h-[40px] bg-white rounded-full flex items-center justify-center shrink-0"
                            >
                                <ArrowUpRight className="w-[16px] h-[16px] text-secondary-foreground" />
                            </motion.div>
                        </motion.button>
                    </div>

                </div>
            </div>
        </section>
    );
}