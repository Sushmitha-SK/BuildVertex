"use client";

import React from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { Sparkles } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { BenefitItemProps } from "@/lib/interface";
import { benefits, tags } from "@/lib/data";

function BenefitItem({ title, description, icon: Icon, delay = 0 }: BenefitItemProps) {
    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay, ease: "easeOut" as const }}
            className="flex gap-6"
        >
            <div className="shrink-0 w-10 h-10 bg-secondary/40 border border-secondary rounded-lg flex items-center justify-center">
                <Icon className="w-5 h-5 text-primary" strokeWidth={2.5} />
            </div>
            <div className="flex flex-col gap-1">
                <h3 className="text-secondary-foreground font-onest text-[20px] md:text-[24px] font-semibold leading-[26px] md:leading-[30px] tracking-[-0.6px] md:tracking-[-0.8px]">
                    {title}
                </h3>
                <p className="text-secondary-foreground font-sans text-base md:text-[18px] font-normal leading-[24px] md:leading-[28px] opacity-80">
                    {description}
                </p>
            </div>
        </motion.div>
    );
}

export default function WhyChooseUs({ className }: { className?: string }) {
    const containerRef = React.useRef<HTMLDivElement>(null);
    const listRef = React.useRef<HTMLDivElement>(null);
    const [isLargeScreen, setIsLargeScreen] = React.useState(false);

    React.useEffect(() => {
        const checkScreen = () => setIsLargeScreen(window.innerWidth >= 1024);
        checkScreen();
        window.addEventListener("resize", checkScreen);
        return () => window.removeEventListener("resize", checkScreen);
    }, []);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const scaleY = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    const yTranslate = useTransform(scrollYProgress, [0, 1], ["0%", "-65%"]);
    const y = isLargeScreen ? yTranslate : 0;



    return (
        <>

            <section className={cn("w-full bg-white py-16 md:py-24 lg:py-[120px] flex justify-center", className)}>
                <div className="w-full max-w-[1440px] px-6 lg:px-[96px]">
                    <div className="w-full max-w-[1248px] mx-auto">
                        <div className="flex flex-col lg:flex-row items-start gap-16 lg:gap-[48px] justify-between">

                            {/* Left Column - Sticky */}
                            <div className="w-full lg:max-w-[622px] flex flex-col items-start lg:sticky lg:top-[120px] self-start">
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    className="px-4 py-2 bg-secondary border border-primary/15 rounded-full flex items-center gap-2 mb-8"
                                >
                                    <Sparkles className="w-4 h-4 text-primary fill-primary" />
                                    <span className="text-primary font-sans text-sm font-medium">Why BuildVertex</span>
                                </motion.div>

                                <motion.h2
                                    initial={{ opacity: 0, x: -30 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" as const }}
                                    className="text-secondary-foreground font-onest text-[32px] sm:text-[42px] md:text-[52px] font-semibold leading-[38px] sm:leading-[48px] md:leading-[58px] tracking-[-1.2px] md:tracking-[-1.8px] mb-3"
                                >
                                    Build with confidence using <i className="text-secondary-foreground/40">reliable</i> construction expertise
                                </motion.h2>

                                <motion.p
                                    initial={{ opacity: 0, x: -30 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" as const }}
                                    className="text-secondary-foreground font-sans text-lg md:text-[20px] font-normal leading-[24px] md:leading-[30px] opacity-80 mb-16 max-w-[560px]"
                                >
                                    From groundbreaking to final walkthrough, BuildVertex delivers the craftsmanship, safety, and precision your project deserves.
                                </motion.p>

                                <div className="flex flex-wrap gap-3">
                                    {tags.map((tag: string, idx: number) => (
                                        <motion.span
                                            key={tag}
                                            initial={{ opacity: 0, scale: 0.9 }}
                                            whileInView={{ opacity: 1, scale: 1 }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 0.5, delay: 0.3 + idx * 0.1, ease: "easeOut" as const }}
                                            className="px-6 py-3 border border-secondary-foreground/10 rounded-full text-secondary-foreground font-sans text-[16px] md:text-[18px] font-normal hover:bg-secondary transition-colors cursor-default"
                                        >
                                            {tag}
                                        </motion.span>
                                    ))}
                                </div>
                            </div>

                            {/* Right Column - Scrollable List */}
                            <div ref={containerRef} className="flex-1 lg:max-w-[578px] flex items-start pr-0 lg:h-[300vh] h-auto relative w-full">
                                <div className="lg:sticky lg:top-[120px] lg:h-[800px] h-auto flex items-start w-full lg:overflow-hidden overflow-visible">
                                    <div className="hidden lg:block absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-background via-background/95 to-transparent z-10 pointer-events-none" />

                                    <div className="hidden lg:flex flex-col items-center mr-10 xl:mr-12 relative w-[2px] bg-primary/10 self-stretch">
                                        <motion.div
                                            style={{ scaleY, originY: 0 }}
                                            className="w-full bg-primary absolute top-0 left-0 h-full"
                                        />
                                    </div>

                                    <motion.div
                                        ref={listRef}
                                        style={{ y }}
                                        className="w-full lg:w-[514px] flex flex-col gap-10 md:gap-12 lg:gap-16 lg:pt-28 lg:pb-40 pt-0 pb-0"
                                    >
                                        {benefits.map((benefit: { title: string; description: string; icon: LucideIcon }, idx: number) => (
                                            <BenefitItem
                                                key={idx}
                                                title={benefit.title}
                                                description={benefit.description}
                                                icon={benefit.icon}
                                                delay={0.4 + idx * 0.1}
                                            />
                                        ))}
                                    </motion.div>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}