'use client'

import React from 'react';
import { ArrowUpRight, Zap } from 'lucide-react';
import { CTAButtonProps } from '@/lib/interface';
import { motion } from "framer-motion";

function CTAButton({ text }: CTAButtonProps) {
    const [isHovered, setIsHovered] = React.useState(false);

    return (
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

            className="flex items-center h-14 min-w-fit w-max bg-primary rounded-full group cursor-pointer transition-colorsduration-300 hover:bg-primary overflow-hidden gap-3 shadow-[0_8px_32px_rgba(0,0,0,0.12)]">

            <motion.div
                layout="position"
                style={{ order: isHovered ? 2 : 1 }}
                transition={{
                    type: "spring",
                    stiffness: 400,
                    damping: 35,
                }}
                className="font-sans text-[18px] font-medium leading-7 text-white whitespace-nowrap">
                {text}
            </motion.div>

            {/* Icon Circle */}
            <motion.div
                layout="position"
                style={{ order: isHovered ? 1 : 2 }}
                transition={{
                    type: "spring",
                    stiffness: 400,
                    damping: 35,
                }}
                className="w-10 h-10 bg-white rounded-full flex items-center justify-center shrink-0"

            >
                <ArrowUpRight className="w-4 h-4 text-secondary-foreground" />

            </motion.div>
        </motion.button>
    );
}
export default function CTA() {
    return (
        <section className="w-full relative pt-24 pb-16 z-10 border-b border-secondary/40 bg-white">
            <div className="max-w-7xl w-full mx-auto px-6 lg:px-12 flex flex-col items-center">
                <div className="w-full bg-linear-to-br from-secondary/30 to-(--color-background) border border-secondary/60 rounded-3xl p-8 md:p-14 backdrop-blur-2xl relative overflow-hidden flex flex-col items-center text-center shadow-2xl">

                    <div className="absolute -top-24 -left-24 w-72 h-72 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
                    <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-secondary/40 rounded-full blur-3xl pointer-events-none" />

                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary/10 border border-primary/20 mb-6 text-(--color-primary) text-xs font-semibold uppercase tracking-widest"
                    >
                        <Zap className="w-3.5 h-3.5" />
                        <span>Next-Gen Architecture</span>
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="max-w-175 font-semibold text-3xl md:text-5xl lg:text-6xl tracking-tight leading-[1.1] mb-4 text-(--color-foreground)"
                    >
                        Let's build something <span className="text-secondary-foreground/40 bg-clip-text italic">exceptional</span> together.
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="max-w-140 text-foreground/70 text-base md:text-lg leading-relaxed mb-8"
                    >
                        From initial concept to precision engineering, BuildVertex transforms structural blueprints into enduring landmarks.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="flex flex-col sm:flex-row items-center gap-3.5">
                        <CTAButton text="Book a consultation" variant="primary" />
                    </motion.div>

                </div>
            </div>
        </section>
    );
}