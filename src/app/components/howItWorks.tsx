"use client";

import React from "react";
import { motion } from "framer-motion";
import { ProcessStep } from "@/lib/interface";
import { steps } from "@/lib/data";

export default function HowItWorks({ className }: { className?: string }) {
    return (
        <section className={"w-full bg-background py-20 lg:py-32 overflow-hidden " + (className || "")}>
            <div className="w-full max-w-[1248px] mx-auto relative px-4 md:px-6">
                <div className="flex flex-col items-start gap-16 lg:gap-24">

                    {/* Header Area */}
                    <div className="flex flex-col lg:flex-row lg:items-end justify-between w-full gap-8">
                        <div className="flex flex-col items-start w-full lg:max-w-[600px]">
                            <motion.span
                                initial={{ opacity: 0, y: -10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="font-sans text-xs uppercase tracking-[0.2em] text-secondary-foreground/60 mb-4 font-medium"
                            >
                                How We Work
                            </motion.span>

                            <motion.h2
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.1 }}
                                className="text-secondary-foreground font-onest text-[36px] sm:text-[50px] lg:text-[60px] font-normal leading-[1.05] tracking-[-1.5px] w-full text-left"
                            >
                                From first conversation <br />
                                to final walkthrough.
                            </motion.h2>
                        </div>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="text-secondary-foreground/70 font-inter text-base lg:text-lg font-normal leading-relaxed lg:max-w-[420px]"
                        >
                            Great construction isn’t only visible from across the room. It’s in the alignment of a cabinet, the edge of a stone slab, the way materials meet, and the details that hold everything together.
                        </motion.p>
                    </div>

                    {/* Grid of Steps */}
                    <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
                        {steps.map((step: ProcessStep, index: number) => (
                            <motion.div
                                key={step.id}
                                initial={{ y: 30, opacity: 0 }}
                                whileInView={{ y: 0, opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1, duration: 0.4 }}
                                className="flex flex-col relative pt-6 border-t border-secondary-foreground/20"
                            >
                                <span className="font-onest text-[48px] lg:text-[56px] font-normal leading-none text-secondary-foreground/40 mb-6">
                                    {String(step.id).padStart(2, "0")}
                                </span>

                                <h3 className="text-secondary-foreground font-onest text-[20px] lg:text-[22px] font-medium leading-snug tracking-[-0.3px] mb-3">
                                    {step.heading}
                                </h3>

                                <p className="text-secondary-foreground/70 font-inter text-sm lg:text-base font-normal leading-relaxed">
                                    {step.subheading}
                                </p>
                            </motion.div>
                        ))}
                    </div>

                </div>
            </div>
        </section>
    );
}