"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FaqItem } from "@/lib/interface";
import { faqs } from "@/lib/data";

const containerVariants: Variants = {
    hidden: {},
    show: {
        transition: { staggerChildren: 0.08 },
    },
};

const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    show: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.5, ease: [0.25, 1, 0.5, 1] },
    },
};

function MinimalChevron({ open }: { open: boolean }) {
    return (
        <motion.div
            animate={{ rotate: open ? 180 : 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${open ? "bg-foreground text-background" : "bg-secondary text-secondary-foreground"
                }`}
        >
            <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
            >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
        </motion.div>
    );
}

function FaqRow({
    item,
    open,
    onToggle,
    rowRef,
}: {
    item: FaqItem;
    open: boolean;
    onToggle: () => void;
    rowRef: (el: HTMLDivElement | null) => void;
}) {
    return (
        <motion.div
            ref={rowRef}
            variants={itemVariants}
            className="border-b border-foreground/10 transition-colors last:border-b-0 scroll-mt-28"
        >
            <button
                onClick={onToggle}
                aria-expanded={open}
                className="flex w-full items-center justify-between gap-6 py-7 text-left group cursor-pointer"
            >
                <span className="text-lg font-normal text-foreground tracking-tight transition-colors md:text-xl">
                    {item.question}
                </span>
                <MinimalChevron open={open} />
            </button>

            <AnimatePresence initial={false}>
                {open && (
                    <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0, y: -4 }}
                        animate={{ height: "auto", opacity: 1, y: 0 }}
                        exit={{ height: 0, opacity: 0, y: -4 }}
                        transition={{
                            height: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
                            opacity: { duration: 0.25, ease: "easeInOut" },
                            y: { duration: 0.3, ease: [0.16, 1, 0.3, 1] },
                        }}
                        className="overflow-hidden"
                    >
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.2, delay: 0.05 }}
                            className="pb-8 pt-1 text-base leading-relaxed text-foreground/75 max-w-3xl"
                        >
                            {item.answer}
                        </motion.p>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}

export default function Faq() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);
    const [isHovered, setIsHovered] = useState(false);
    const rowRefs = useRef<(HTMLDivElement | null)[]>([]);

    const handleToggle = (i: number) => {
        const isOpening = openIndex !== i;
        setOpenIndex(isOpening ? i : null);

        if (isOpening) {
            // Wait a beat so the row has started expanding before we measure
            // its position, then bring it smoothly into view.
            requestAnimationFrame(() => {
                rowRefs.current[i]?.scrollIntoView({
                    behavior: "smooth",
                    block: "nearest",
                });
            });
        }
    };

    return (
        <section className="bg-background text-foreground py-28 md:py-36">
            <div className="mx-auto max-w-7xl px-6 lg:px-12">
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="flex flex-col md:flex-row md:items-end justify-between mb-20 pb-12 border-b border-foreground/10 gap-8"
                >
                    <div>
                        <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest text-foreground/60 uppercase mb-6">
                            <span className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
                                Frequently Asked Questions
                            </span>
                        </div>
                        <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight text-foreground ">
                            Clear answers for <br />
                            <span className="text-foreground/50 font-playfair">your next project.</span>
                        </h2>
                    </div>

                    <div className="flex items-center">
                        <motion.a
                            href="tel:+15555550123"
                            onMouseEnter={() => setIsHovered(true)}
                            onMouseLeave={() => setIsHovered(false)}
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            animate={{
                                paddingLeft: isHovered ? 8 : 20,
                                paddingRight: isHovered ? 20 : 8,
                            }}
                            transition={{
                                duration: 0.5,
                                ease: [0.22, 1, 0.36, 1] as const,
                                opacity: { duration: 0.8 },
                                y: { duration: 0.8 },
                            }}
                            whileTap={{ scale: 0.98 }}
                            className="inline-flex items-center h-14 bg-primary rounded-full group cursor-pointer overflow-hidden gap-3 shadow-[0_8px_32px_rgba(0,0,0,0.12)] text-primary-foreground no-underline"
                        >
                            <motion.div
                                layout="position"
                                style={{ order: isHovered ? 2 : 1 } as React.CSSProperties}
                                transition={{ type: "spring" as const, stiffness: 400, damping: 35 }}
                                className="font-sans text-[15px] sm:text-[16px] font-medium leading-7 text-primary-foreground whitespace-nowrap px-2"
                            >
                                Have more questions? Call us
                            </motion.div>
                            <motion.div
                                layout="position"
                                style={{ order: isHovered ? 1 : 2 } as React.CSSProperties}
                                transition={{ type: "spring" as const, stiffness: 400, damping: 35 }}
                                className="w-10 h-10 bg-white rounded-full flex items-center justify-center shrink-0 shadow-sm"
                            >
                                <ArrowUpRight className="w-4 h-4 text-secondary-foreground" />
                            </motion.div>
                        </motion.a>
                    </div>
                </motion.div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.1 }}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start"
                >
                    <div className="lg:col-span-4 bg-secondary/50 rounded-2xl p-8 border border-secondary lg:sticky lg:top-28">
                        <h3 className="text-lg font-semibold text-secondary-foreground mb-2">Need direct clarity?</h3>
                        <p className="text-sm text-secondary-foreground/80 leading-relaxed mb-6">
                            Every construction project is unique. If your specific timeline, zoning restriction, or budget scope isn&apos;t covered here, our senior project managers are available directly.
                        </p>
                        <div className="pt-4 border-t border-secondary-foreground/10 flex items-center justify-between text-sm">
                            <span className="text-secondary-foreground/70">Direct Line</span>
                            <a href="tel:+15555550123" className="font-semibold text-secondary-foreground hover:underline">
                                (555) 555-0123
                            </a>
                        </div>
                    </div>

                    <div className="lg:col-span-8">
                        {faqs.map((item, i) => (
                            <FaqRow
                                key={item.question}
                                item={item}
                                open={openIndex === i}
                                onToggle={() => handleToggle(i)}
                                rowRef={(el) => {
                                    rowRefs.current[i] = el;
                                }}
                            />
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}