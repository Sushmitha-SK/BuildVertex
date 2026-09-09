"use client";

import React from "react";
import { motion } from "framer-motion";
import {
    Sparkles,
    ArrowUpRight,
    Check,
    type LucideIcon
} from "lucide-react";
import { cn } from "@/lib/utils";
import { ProcessStep } from "@/lib/interface";
import { steps } from "@/lib/data";


export default function HowItWorks({ className }: { className?: string }) {
    const [isHoveringBtn, setIsHoveringBtn] = React.useState(false);

    return (
        <>

            <section className={"w-full bg-background py-20 lg:py-32 overflow-hidden " + (className || "")}>
                <div className="w-full max-w-[1248px] mx-auto relative px-4 md:px-6">
                    <div className="flex flex-col items-start gap-12 lg:gap-16">

                        {/* Header Area */}
                        <div className="flex flex-col items-start w-full">
                            <motion.div
                                initial={{ x: -20, opacity: 0 }}
                                whileInView={{ x: 0, opacity: 1 }}
                                viewport={{ once: true }}
                                className="flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/10 bg-primary/5 whitespace-nowrap mb-6"
                            >
                                <Sparkles className="w-4 h-4 text-primary" strokeWidth={2.5} />
                                <span className="text-primary text-center font-inter text-base font-normal leading-6 tracking-[-0.3px]">
                                    Process
                                </span>
                            </motion.div>

                            <motion.h2
                                initial={{ x: -30, opacity: 0 }}
                                whileInView={{ x: 0, opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2 }}
                                className="text-secondary-foreground font-onest text-[32px] sm:text-[44px] lg:text-[52px] font-semibold leading-tight lg:leading-[58px] tracking-[-1.2px] lg:tracking-[-1.8px] w-full lg:max-w-[556px] text-left"
                            >
                                Building your project
                                <br className="block lg:hidden" />
                                {" "}in{" "}
                                <span className="text-secondary-foreground/40 font-playfair italic font-semibold">
                                    4 simple
                                </span>{" "}
                                steps
                            </motion.h2>
                        </div>

                        {/* Grid of Step Cards */}
                        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-5">
                            {steps.map((step: ProcessStep, index: number) => (
                                <motion.div
                                    key={step.id}
                                    initial={{ y: 30, opacity: 0 }}
                                    whileInView={{ y: 0, opacity: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1, duration: 0.4 }}
                                    className="group relative flex flex-col bg-white rounded-[28px] border border-secondary-foreground/[0.06] shadow-[0_0_20px_0_rgba(4,39,24,0.04)] p-7 lg:p-8 overflow-hidden hover:border-primary/20 transition-colors duration-300"
                                >
                                    {/* Step Number Watermark */}
                                    <span className="absolute -top-4 right-4 font-onest text-[96px] font-bold leading-none text-secondary-foreground/[0.04] select-none pointer-events-none">
                                        {String(step.id).padStart(2, "0")}
                                    </span>

                                    <div className="relative flex items-center gap-3 mb-6">
                                        <div className="w-14 h-14 shrink-0 rounded-xl border border-secondary-foreground/10 bg-secondary/30 flex items-center justify-center p-3.5 group-hover:bg-primary/10 group-hover:border-primary/20 transition-colors duration-300">
                                            <step.icon className="w-6 h-6 text-primary" strokeWidth={2.5} />
                                        </div>
                                        <span className="font-onest text-sm font-semibold text-primary tracking-wide uppercase">
                                            Step {String(step.id).padStart(2, "0")}
                                        </span>
                                    </div>

                                    <h3 className="relative text-secondary-foreground font-onest text-[24px] lg:text-[26px] font-semibold leading-tight tracking-[-0.6px] mb-3">
                                        {step.heading}
                                    </h3>

                                    <p className="relative text-secondary-foreground font-inter text-base font-normal leading-relaxed opacity-70 mb-6">
                                        {step.subheading}
                                    </p>

                                    <div className="relative flex flex-col gap-3 mt-auto">
                                        {step.list.map((item: string, i: number) => (
                                            <div key={"li-" + step.id + "-" + i} className="flex items-center gap-3">
                                                <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                                                    <Check className="w-3 h-3 text-primary stroke-[3px]" />
                                                </div>
                                                <span className="text-secondary-foreground font-inter text-sm font-medium leading-6 tracking-[-0.2px]">
                                                    {item}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {/* Action Button */}
                         <motion.button
                            initial={{ y: 20, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 }}
                            onMouseEnter={() => setIsHoveringBtn(true)}
                            onMouseLeave={() => setIsHoveringBtn(false)}
                            layout
                            className={cn(
                                "flex items-center gap-3 py-2 rounded-full bg-primary group cursor-pointer relative h-14 mx-auto transition-all duration-300",
                                isHoveringBtn ? "flex-row-reverse pl-2 pr-5" : "flex-row pl-5 pr-2"
                            )}
                        >
                            <motion.span
                                layout
                                className="font-sans text-[18px] font-medium leading-[28px] text-white whitespace-nowrap"
                            >
                                Try for Free
                            </motion.span>

                            <motion.div
                                layout
                                className="w-10 h-10 rounded-full bg-primary-foreground flex items-center justify-center relative overflow-hidden"
                            >
                                <motion.div
                                    animate={{
                                        x: isHoveringBtn ? [-20, 0] : 0,
                                        opacity: isHoveringBtn ? [0, 1] : 1
                                    }}
                                    transition={{ duration: 0.3, delay: isHoveringBtn ? 0.1 : 0 }}
                                >
                                    <ArrowUpRight className="w-4 h-4 text-foreground" />
                                </motion.div>
                            </motion.div>
                        </motion.button>

                    </div>
                </div>
            </section>
        </>
    );
}