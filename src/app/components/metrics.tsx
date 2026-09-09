"use client";

import React, { useState, } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FeatureCard } from "./featureCard";

export default function Metrics({ className }: { className?: string }) {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <>
            <section
                className={"w-full bg-background py-20 lg:py-32 flex justify-center " + (className || "")}
            >
                <div className="w-full max-w-[1440px] px-6 lg:px-[96px]">
                    <div className="w-full max-w-[1248px] mx-auto">
                        {/* Header Row */}
                        <div className="flex flex-col md:flex-row md:justify-between md:items-end mb-10 md:mb-[64px] gap-8">
                            <motion.h1
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8, ease: "easeOut" as const }}
                                className="max-w-[584px] text-[36px] md:text-[52px] font-heading font-semibold leading-[42px] md:leading-[58px] tracking-[-1.2px] md:tracking-[-1.8px] text-[#042718]"
                            >
                                Driven by quality, defined by <i className="text-[rgba(0,0,0,0.40)]">results</i>
                            </motion.h1>

                            <motion.button
                                onMouseEnter={() => setIsHovered(true)}
                                onMouseLeave={() => setIsHovered(false)}
                                initial={{ opacity: 0, x: 30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                animate={{
                                    paddingLeft: isHovered ? 8 : 20,
                                    paddingRight: isHovered ? 20 : 8,
                                }}
                                transition={{
                                    duration: 0.5,
                                    ease: [0.22, 1, 0.36, 1] as const,
                                    opacity: { duration: 0.8 },
                                    x: { duration: 0.8 },
                                }}
                                whileTap={{ scale: 0.98 }}
                                className="flex items-center h-[56px] min-w-fit w-max bg-primary rounded-full group cursor-pointer transition-colors 
                                duration-300 hover:bg-primary overflow-hidden gap-[12px]"
                            >
                                <motion.div
                                    layout="position"
                                    style={{ order: isHovered ? 2 : 1 } as React.CSSProperties}
                                    transition={{ type: "spring" as const, stiffness: 400, damping: 35 }}
                                    className="font-sans text-[18px] font-medium leading-[28px] text-white whitespace-nowrap"
                                >
                                    Try for Free
                                </motion.div>
                                <motion.div
                                    layout="position"
                                    style={{ order: isHovered ? 1 : 2 } as React.CSSProperties}
                                    transition={{ type: "spring" as const, stiffness: 400, damping: 35 }}
                                    className="w-[40px] h-[40px] bg-white rounded-full flex items-center justify-center shrink-0"
                                >
                                    <ArrowUpRight className="w-[16px] h-[16px] text-foreground" />
                                </motion.div>
                            </motion.button>
                        </div>

                        {/* Cards Grid */}
                        <div className="flex flex-col lg:flex-row gap-[24px]">
                            <FeatureCard
                                delay={0.1}
                                bgColor="#D2DDEA"
                                brandName="Building Construction"
                                description="Comprehensive construction services for residential and industrial projects with a focus on durability."
                                percentage={38}
                                statLabel="Increase in structural durability and lifespan"
                            />
                            <FeatureCard
                                delay={0.2}
                                bgColor="#EBE3D2"
                                brandName="Commercial Renovate"
                                description="Transforming existing commercial spaces into modern, efficient, and aesthetic environments."
                                percentage={45}
                                statLabel="Improvement in space efficiency post-renovation"
                            />
                            <FeatureCard
                                delay={0.3}
                                bgColor="#D4E5CD"
                                brandName="Architecture Design"
                                description="Innovative architectural planning and conceptual design tailored to your specific vision."
                                percentage={30}
                                statLabel="Faster concept-to-blueprint turnaround"
                            />
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}