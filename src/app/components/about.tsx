"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { images } from "@/assets/assets";
import { highlights } from "@/lib/data";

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

export default function About({ className }: { className?: string }) {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <section id="about"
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
                    <motion.div
                        variants={fadeIn}
                        className="relative w-full h-125 sm:h-137.5 lg:h-150 order-1"
                    >
                        <div className="absolute top-0 left-0 w-[82%] h-[78%] rounded-2xl overflow-hidden">
                            <Image
                                src={images.aboutBuildVertex.src}
                                alt="BuildVertex team reviewing plans on an active project site"
                                fill
                                sizes="(max-width: 1024px) 82vw, 41vw"
                                className="object-cover"
                            />
                        </div>

                        <div className="absolute bottom-0 right-0 w-[52%] h-[46%] rounded-xl overflow-hidden border-4 border-secondary shadow-[0_20px_45px_-15px_rgba(20,31,18,0.35)]">
                            <Image
                                src={images.aboutSecondary.src}
                                alt="Close-up of structural joinery detail"
                                fill
                                sizes="(max-width: 1024px) 52vw, 26vw"
                                className="object-cover"
                            />
                        </div>

                        <div className="absolute top-6 right-0 sm:-right-6 flex flex-col gap-1 px-5 py-4 rounded-xl bg-background/90 backdrop-blur-sm border border-foreground/10 shadow-[0_15px_35px_-10px_rgba(20,31,18,0.25)]">
                            <span className="font-onest text-2xl font-semibold text-foreground">
                                500+
                            </span>
                            <span className=" text-xs leading-tight text-foreground/60 max-w-25">
                                Projects delivered on time, every time
                            </span>
                        </div>
                    </motion.div>

                    <div className="flex flex-col order-2">
                        <motion.div
                            variants={fadeUp}
                            className="inline-flex items-center gap-2 w-fit px-4 py-1.5 mb-6"
                        >


                            <span className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
                                About Us
                            </span>
                        </motion.div>
                        <motion.h2
                            variants={fadeUp}
                            className="font-onest text-[34px] sm:text-[42px] lg:text-[48px] font-semibold leading-tight tracking-tight text-foreground"
                        >
                            Crafted with purpose.{" "}
                            <span className="font-playfair italic font-semibold text-foreground/50 tracking-normal">
                                Built to last.
                            </span>
                        </motion.h2>

                        <motion.p
                            variants={fadeUp}
                            className="mt-6  text-base lg:text-lg leading-relaxed tracking-[-0.2px] text-foreground/70 max-w-125"
                        >
                            Every project begins with a clear vision and ends with a result built to
                            stand the test of time. From thoughtful planning to precise execution,
                            BuildVertex brings experience, craftsmanship, and attention to detail
                            together to create spaces that truly make a difference.
                        </motion.p>

                        <motion.div
                            variants={fadeUp}
                            className="mt-10 border-t border-foreground/10"
                        >
                            {highlights.map((item) => (
                                <div
                                    key={item.label}
                                    className="flex items-start gap-6 py-6 border-b border-foreground/10"
                                >
                                    <span className="font-onest text-2xl sm:text-3xl font-semibold text-primary shrink-0 w-16">
                                        {item.stat}
                                    </span>
                                    <div>
                                        <p className=" text-base font-medium text-foreground">
                                            {item.label}
                                        </p>
                                        <p className=" text-sm leading-relaxed text-foreground/60 mt-1 max-w-100">
                                            {item.description}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </motion.div>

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
                            className="flex items-center h-14 mt-10 min-w-fit w-max bg-primary rounded-full group cursor-pointer transition-colors
                                duration-300 hover:bg-primary overflow-hidden gap-3 shadow-[0_8px_32px_rgba(0,0,0,0.12)]"
                        >
                            <motion.div
                                layout="position"
                                style={{ order: isHovered ? 2 : 1 } as React.CSSProperties}
                                transition={{ type: "spring" as const, stiffness: 400, damping: 35 }}
                                className="font-sans text-[18px] font-medium leading-7 text-primary-foreground whitespace-nowrap"
                            >
                                More About Us
                            </motion.div>
                            <motion.div
                                layout="position"
                                style={{ order: isHovered ? 1 : 2 } as React.CSSProperties}
                                transition={{ type: "spring" as const, stiffness: 400, damping: 35 }}
                                className="w-10 h-10 bg-primary-foreground rounded-full flex items-center justify-center shrink-0"
                            >
                                <ArrowUpRight className="w-4 h-4 text-secondary-foreground" />
                            </motion.div>
                        </motion.a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}