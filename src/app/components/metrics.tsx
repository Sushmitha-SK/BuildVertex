"use client";

import React, { useState, } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { metric,} from "@/lib/data";
import { Counter } from "./counter";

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
                                Built on experience. Proven by <i className="text-[rgba(0,0,0,0.40)] font-playfair">results</i>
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

           
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
                            {metric.map((metric, index) => (
                                <motion.div
                                    key={metric.label}
                                    initial={{ opacity: 0, y: 40 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, margin: "-80px" }}
                                    transition={{
                                        duration: 0.8,
                                        delay: index * 0.1,
                                        ease: [0.21, 0.47, 0.32, 0.98],
                                    }}
                                    style={{ backgroundColor: metric.bgColor }}
                                    className="group relative min-h-[420px] overflow-hidden rounded-3xl p-6 md:p-8 flex flex-col justify-between"
                                >
                                    {/* Top */}
                                    <div className="flex items-center justify-between">
                                        <span className="font-sans text-[12px] md:text-[13px] font-semibold tracking-[0.12em] text-[#042718]/60">
                                            {metric.eyebrow}
                                        </span>

                                        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#042718]/15 text-sm text-[#042718]/70 transition-transform duration-500 group-hover:rotate-45">
                                            ↗
                                        </span>
                                    </div>

                                    {/* Main metric */}
                                    <div className="mt-16">
                                        <h3 className="font-heading text-[64px] md:text-[76px] font-semibold leading-none tracking-[-3px] text-[#042718]">
                                            <Counter
                                                value={metric.value}
                                                suffix={metric.suffix}
                                            />
                                        </h3>

                                        <p className="mt-4 font-heading text-[22px] md:text-[24px] font-semibold leading-7 text-[#042718]">
                                            {metric.label}
                                        </p>

                                        <p className="mt-4 max-w-[340px] font-sans text-[15px] md:text-[16px] font-normal leading-6 text-[#042718]/65">
                                            {metric.description}
                                        </p>
                                    </div>

                                    {/* Bottom */}
                                    <div className="mt-10 flex flex-wrap gap-2 border-t border-[#042718]/15 pt-5">
                                        {metric.highlights.map((highlight) => (
                                            <span
                                                key={highlight}
                                                className="rounded-full border border-[#042718]/15 bg-white/20 px-3 py-1.5 font-sans text-[12px] font-medium text-[#042718]/70"
                                            >
                                                {highlight}
                                            </span>
                                        ))}
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}