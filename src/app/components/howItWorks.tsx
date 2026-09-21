"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion, useScroll, useTransform, MotionValue, Variants } from "framer-motion";
import { defaultSteps } from "@/lib/data";
import { Sparkles } from "lucide-react";

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.13,
            delayChildren: 0.15,
        },
    },
};

const itemVariants: Variants = {
    hidden: { opacity: 0, y: 44, scale: 0.94, filter: "blur(10px)" },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        filter: "blur(0px)",
        transition: {
            duration: 0.9,
            ease: [0.16, 1, 0.3, 1],
        },
    },
};

type Point = { x: number; y: number };

function buildSmoothPath(points: Point[]) {
    if (points.length < 2) return "";
    let d = `M ${points[0].x} ${points[0].y}`;
    for (let i = 0; i < points.length - 1; i++) {
        const p0 = points[i];
        const p1 = points[i + 1];
        const cx1 = p0.x + (p1.x - p0.x) / 2;
        const cy1 = p0.y;
        const cx2 = p0.x + (p1.x - p0.x) / 2;
        const cy2 = p1.y;
        d += ` C ${cx1} ${cy1}, ${cx2} ${cy2}, ${p1.x} ${p1.y}`;
    }
    return d;
}

function ProgressNode({
    point,
    threshold,
    scrollYProgress,
}: {
    point: Point;
    threshold: number;
    scrollYProgress: MotionValue<number>;
}) {
    const popStart = Math.max(0, threshold - 0.06);
    const popMid = Math.max(0, threshold - 0.02);
    const pulseEnd = Math.min(1, threshold + 0.12);

    const dotOpacity = useTransform(scrollYProgress, [popStart, threshold], [0, 1]);
    const dotScale = useTransform(
        scrollYProgress,
        [popStart, popMid, threshold],
        [0.3, 1.35, 1]
    );

    const ringScale = useTransform(scrollYProgress, [threshold, pulseEnd], [0.6, 2.4]);
    const ringOpacity = useTransform(
        scrollYProgress,
        [threshold, threshold + 0.02, pulseEnd],
        [0, 0.45, 0]
    );

    const glow = useTransform(dotOpacity, (o) => `drop-shadow(0 0 ${o * 7}px var(--primary))`);

    return (
        <g>
            <motion.circle
                cx={point.x}
                cy={point.y}
                r={4.5}
                fill="var(--primary)"
                style={{ scale: ringScale, opacity: ringOpacity, transformOrigin: `${point.x}px ${point.y}px` }}
            />
            <motion.circle
                cx={point.x}
                cy={point.y}
                r={4.5}
                fill="var(--primary)"
                style={{
                    opacity: dotOpacity,
                    scale: dotScale,
                    filter: glow,
                    transformOrigin: `${point.x}px ${point.y}px`,
                }}
            />
        </g>
    );
}

export default function HowItWorks({ className = "", steps = defaultSteps }) {
    const sectionRef = useRef<HTMLDivElement>(null);
    const gridRef = useRef<HTMLDivElement>(null);
    const cardRefs = useRef<Array<HTMLDivElement | null>>([]);

    const [points, setPoints] = useState<Point[]>([]);
    const [pathD, setPathD] = useState("");
    const [isDesktop, setIsDesktop] = useState(false);
    const [cardsSettled, setCardsSettled] = useState(false);

    const { scrollYProgress } = useScroll({
        target: gridRef,
        offset: ["start 0.8", "end 0.35"],
    });

    const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);
    const glowOpacity = useTransform(scrollYProgress, [0, 0.05, 0.95, 1], [0, 1, 1, 0]);

    const measure = useCallback(() => {
        const grid = gridRef.current;
        if (!grid) return;

        const mq = window.matchMedia("(min-width: 1024px)");
        setIsDesktop(mq.matches);
        if (!mq.matches) {
            setPoints([]);
            setPathD("");
            return;
        }

        const gridRect = grid.getBoundingClientRect();
        const nextPoints: Point[] = cardRefs.current
            .filter((el): el is HTMLDivElement => Boolean(el))
            .map((el) => {
                const rect = el.getBoundingClientRect();
                return {
                    x: rect.left - gridRect.left + rect.width / 2,
                    y: rect.top - gridRect.top + 34, // near the "Phase 0X" row
                };
            });

        setPoints(nextPoints);
        setPathD(buildSmoothPath(nextPoints));
    }, []);

    useEffect(() => {
        if (!cardsSettled) return;

        measure();
        window.addEventListener("resize", measure);

        const ro = new ResizeObserver(() => measure());
        if (gridRef.current) ro.observe(gridRef.current);

        return () => {
            window.removeEventListener("resize", measure);
            ro.disconnect();
        };
    }, [cardsSettled, measure]);

    return (
        <section
            id="process"
            ref={sectionRef}
            className={`w-full bg-background py-24 lg:py-36 overflow-hidden ${className}`}
        >
            <div className="w-full max-w-330 mx-auto px-6 md:px-10">
                <div className="flex flex-col gap-20 lg:gap-28">
                    <div className="flex flex-col lg:flex-row lg:items-end justify-between w-full gap-10">
                        <div className="flex flex-col items-start w-full lg:max-w-175">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4 }}
                                className="inline-flex items-center px-1 py-1.5 gap-2 rounded-full backdrop-blur-sm mb-6"
                            >

                                <span className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
                                    How We Work
                                </span>
                            </motion.div>

                            <motion.h2
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: 0.1 }}
                                className="text-secondary-foreground font-onest text-[32px] sm:text-[42px] md:text-[52px] font-semibold leading-9.5 sm:leading-12 md:leading-14.5 tracking-[-1.2px] md:tracking-[-1.8px] max-w-175"
                            >
                                Four steps to a <br />
                                <i className="text-secondary-foreground/40 font-playfair">landscape</i> you&apos;ll love.
                            </motion.h2>
                        </div>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="text-secondary-foreground text-base lg:text-[17px] font-normal leading-relaxed lg:max-w-97.5 lg:pb-2"
                        >
                            A clear and collaborative process that transforms ideas into a functional, beautiful landscape designed for long-term enjoyment and growth.
                        </motion.p>
                    </div>

                    <motion.div
                        ref={gridRef}
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        onAnimationComplete={(definition) => {
                            if (definition === "visible") setCardsSettled(true);
                        }}
                        className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 items-start pt-4"
                        style={{ perspective: 1000 }}
                    >
                        {cardsSettled && isDesktop && pathD && (
                            <motion.svg
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 0.4, ease: "easeOut" }}
                                className="pointer-events-none absolute inset-0 hidden lg:block"
                                width="100%"
                                height="100%"
                                style={{ overflow: "visible" }}
                            >
                                <path
                                    d={pathD}
                                    fill="none"
                                    stroke="currentColor"
                                    className="text-secondary-foreground/15"
                                    strokeWidth={2}
                                    strokeDasharray="3 7"
                                    strokeLinecap="round"
                                />
                                <motion.path
                                    d={pathD}
                                    fill="none"
                                    stroke="var(--primary)"
                                    strokeWidth={2}
                                    strokeLinecap="round"
                                    style={{ pathLength, opacity: glowOpacity }}
                                />
                                {points.map((p, i) => (
                                    <ProgressNode
                                        key={i}
                                        point={p}
                                        threshold={points.length > 1 ? i / (points.length - 1) : 0}
                                        scrollYProgress={scrollYProgress}
                                    />
                                ))}
                            </motion.svg>
                        )}

                        {steps.map((step, index) => {
                            const offsetClasses = [
                                "lg:translate-y-20",
                                "lg:translate-y-0",
                                "lg:translate-y-24",
                                "lg:translate-y-4",
                            ][index % 4];

                            return (
                                <motion.div
                                    key={step.id}
                                    ref={(el) => { cardRefs.current[index] = el; }}
                                    variants={itemVariants}
                                    className={`relative z-10 flex flex-col justify-between p-8 sm:p-10 rounded-2xl min-h-85 lg:min-h-95 shadow-sm hover:shadow-md transition-shadow duration-300 border border-black/5 dark:border-white/5 overflow-hidden ${step.bgClass} ${offsetClasses}`}
                                >
                                    <div className="absolute right-4 top-2 font-serif italic text-[90px] lg:text-[110px] font-bold text-[#1A1A1A]/4 dark:text-white/4 pointer-events-none select-none leading-none z-0">
                                        {String(step.id).padStart(2, "0")}
                                    </div>

                                    <div className="flex items-center justify-between w-full z-10">
                                        <span className="text-xs font-semibold uppercase tracking-wider text-[#1A1A1A]/40 dark:text-white/40 font-sans">
                                            Phase 0{step.id}
                                        </span>

                                    </div>

                                    <div className="flex flex-col gap-3 my-auto z-10 py-6">
                                        <h3 className="text-[#1A1A1A] dark:text-white font-sans text-[20px] lg:text-[22px] font-medium leading-[1.3] tracking-[-0.2px]">
                                            {step.heading}
                                        </h3>
                                        <p className="text-[#666666] dark:text-gray-300 font-sans text-sm lg:text-[15px] font-normal leading-relaxed">
                                            {step.subheading}
                                        </p>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </motion.div>

                </div>
            </div>
        </section>
    );
}