"use client";

import { useEffect, useRef } from "react";
import { motion, useAnimationControls, useInView, useSpring, useTransform } from "framer-motion";
import { Sparkles, Star } from "lucide-react";
import { CounterProps } from "@/lib/interface";
import { backgroundVideo, metrics, testimonials } from "@/lib/data";
import Image from "next/image";

function Counter({ value, suffix }: CounterProps) {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    const spring = useSpring(0, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001,
    });

    const display = useTransform(spring, (current: number) => Math.floor(current).toString());

    useEffect(() => {
        if (isInView) {
            spring.set(value);
        }
    }, [isInView, spring, value]);

    return (
        <div ref={ref} className="flex justify-center items-baseline gap-0.5">
            <motion.span className="text-secondary-foreground text-[52px] font-semibold leading-14.5 tracking-[-1.8px]">
                {display}
            </motion.span>
            <span className="text-secondary-foreground/40 text-[42px] font-semibold leading-12 tracking-[-2px]">
                {suffix}
            </span>
        </div>
    );
}

function MetricCard({
    number,
    suffix,
    title,
    description,
    delay,
}: {
    number: number;
    suffix: string;
    title: string;
    description: string;
    delay: number;
}) {
    return (
        <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay }}
            className="flex flex-col items-start w-full sm:w-[400px]"
        >
            <div className="flex flex-col items-start w-full sm:w-[294px] p-[20px_24px] gap-2.5 rounded-[24px] bg-white/40 backdrop-blur-md border border-white/20 shadow-[0_8px_32px_rgba(4,39,24,0.06)]">
                <Counter value={number} suffix={suffix} />
                <p className="text-secondary-foreground text-[18px] font-medium leading-[28px]">
                    {title}
                </p>
            </div>
            <p className="mt-4 text-secondary-foreground text-[16px] font-normal leading-[24px] tracking-[-0.3px] opacity-80 line-clamp-2 pr-[20px]">
                {description}
            </p>
        </motion.div>
    );
}

export default function MetricWithTestimonials({ className }: { className?: string }) {
    const bottomTestimonials = testimonials.slice(1, 4);
    const duplicatedBottomTestimonials = [...bottomTestimonials, ...bottomTestimonials, ...bottomTestimonials];

    const controls = useAnimationControls();

    useEffect(() => {
        controls.start({
            x: ["0%", "-50%"],
            transition: {
                duration: 30,
                repeat: Infinity,
                ease: "linear",
            },
        });
    }, [controls]);

    return (
        <div className={"flex flex-col w-full " + (className || "")}>
            {/* Metrics Section */}
            <section className="w-full bg-white py-16 lg:pt-32 lg:pb-16 overflow-hidden flex justify-center">
                <div className="w-full max-w-312 px-6 lg:px-0 flex flex-col items-center">
                    <motion.div
                        initial={{ y: 10, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary border border-secondary-foreground/8"
                    >
                        <Sparkles size={14} strokeWidth={3} className="text-primary" />
                        <span className="text-sm font-medium text-primary">Our Track Record</span>
                    </motion.div>

                    <motion.h2
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        variants={{
                            hidden: { opacity: 1 },
                            visible: {
                                transition: { staggerChildren: 0.015 },
                            },
                        }}
                        className="mt-6 sm:mt-8 w-full max-w-242.5 text-center text-[30px] sm:text-[36px] lg:text-[42px] font-semibold leading-[1.2] 
                        sm:leading-11 lg:leading-12 tracking-[-1.5px] sm:tracking-[-2px]"
                    >
                        {"Building stronger, delivering faster, and constructing with precision. Let's bring your vision to life together."
                            .split("")
                            .map((char: string, index: number) => (
                                <motion.span
                                    key={index}
                                    variants={{
                                        hidden: { color: "var(--color-secondary)" },
                                        visible: {
                                            color: "var(--color-secondary-foreground)",
                                            transition: { duration: 0.5, ease: "easeOut" as const },
                                        },
                                    }}
                                >
                                    {char}
                                </motion.span>
                            ))}
                    </motion.h2>

                    <div className="mt-12 sm:mt-16 lg:mt-20 flex flex-col sm:flex-row flex-wrap justify-center lg:justify-start items-center sm:items-start gap-10 sm:gap-x-6
                     lg:gap-6 w-full">
                        {metrics.map((metric, index: number) => (
                            <MetricCard
                                key={index}
                                number={metric.number}
                                suffix={metric.suffix}
                                title={metric.title}
                                description={metric.description}
                                delay={0.2 + index * 0.1}
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials Bento Section (Static Top Card + Moving Bottom Track) */}
            <section className="w-full bg-background py-16 lg:pt-16 lg:pb-32 overflow-hidden flex justify-center">
                <div className="w-full max-w-312 px-6 lg:px-0 flex flex-col items-center">

                    {/* Header */}
                    <div className="flex flex-col items-center text-center mb-16">
                        <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-primary/5 border border-primary/10 mb-4">
                            <Star className="w-3.5 h-3.5 text-primary fill-primary" />
                            <span className="text-[14px] font-medium text-primary tracking-tight">Client Stories</span>
                        </div>

                        <h2 className="text-secondary-foreground text-[28px] sm:text-[36px] md:text-[52px] font-semibold leading-tight tracking-tight max-w-172.5 mb-4 lg:mb-6">
                            Trusted by clients <i className="text-secondary-foreground/40 font-playfair">who build</i> their vision with us
                        </h2>

                        <p className="text-secondary-foreground opacity-80 text-[16px] md:text-[18px] leading-6 md:leading-7 max-w-xl">
                            See how clients are building their dream projects, staying on schedule, and getting quality craftsmanship with BuildVertes.
                        </p>
                    </div>

                    {/* Bento Layout Container */}
                    <div className="flex flex-col gap-6 w-full max-w-312">

                        {/* Static Top Featured Card */}
                        {testimonials[0] && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5 }}
                                className="relative w-full rounded-xl overflow-hidden bg-zinc-900 text-white p-8 md:p-12 flex flex-col justify-between min-h-105 shadow-lg shrink-0"
                            >
                                <div className="absolute inset-0 z-0">
                                    <video
                                        autoPlay
                                        loop
                                        muted
                                        playsInline
                                        className="w-full h-full object-cover opacity-40"
                                    >
                                        <source src={backgroundVideo.src} type="video/mp4" />
                                    </video>
                                    <div className="absolute inset-0 bg-linear-to-r from-black/80 via-black/40 to-transparent" />
                                </div>

                                <div className="relative z-10 flex flex-col items-start max-w-xl gap-6">
                                    <h3 className="text-[32px] md:text-[42px] font-bold tracking-tight text-white leading-none">
                                        Real experiences
                                    </h3>

                                    <div className="flex items-start gap-4">
                                        <div className="p-3 bg-white/10 backdrop-blur-md rounded-2xl shrink-0 text-white font-serif text-lg leading-none">
                                            66
                                        </div>
                                        <p className="text-white/90 text-[18px] md:text-[22px] font-normal leading-relaxed">
                                            &ldquo;{testimonials[0].text}&rdquo;
                                        </p>
                                    </div>
                                </div>

                                <div className="relative z-10 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 pt-12 mt-auto border-t border-white/10">
                                    <div className="flex items-center gap-4">
                                        <div className="relative w-12.5 h-12.5 rounded-full overflow-hidden border-2 border-white/20 shrink-0">
                                            <Image
                                                src={testimonials[0].avatar}
                                                alt={testimonials[0].name}
                                                fill
                                                className="object-cover"
                                            />
                                        </div>
                                        <div>
                                            <p className="font-semibold text-[16px] text-white">
                                                {testimonials[0].name}
                                            </p>
                                            <p className="text-[13px] text-white/60">
                                                {testimonials[0].role}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex gap-6 text-right text-xs tracking-wider uppercase text-white/60">
                                        <div>
                                            <span className="block text-white font-medium text-sm">Timeline</span>
                                            22-Week delivery
                                        </div>
                                        <div>
                                            <span className="block text-white font-medium text-sm">Project</span>
                                            Elmstone house
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        <div className="relative w-full overflow-hidden flex pt-2">
                            <div className="absolute left-0 top-0 bottom-0 w-16 bg-linear-to-r from-background to-transparent z-10 pointer-events-none" />
                            <div className="absolute right-0 top-0 bottom-0 w-16 bg-linear-to-l from-background to-transparent z-10 pointer-events-none" />

                            <motion.div
                                className="flex gap-6 shrink-0 w-max cursor-grab active:cursor-grabbing"
                                animate={controls}
                                onHoverStart={() => controls.stop()}
                                onHoverEnd={() => {
                                    controls.start({
                                        x: ["0%", "-50%"],
                                        transition: {
                                            duration: 30,
                                            repeat: Infinity,
                                            ease: "linear",
                                        },
                                    });
                                }}
                                style={{ willChange: "transform" }}
                            >
                                {duplicatedBottomTestimonials.map((item, idx) => (
                                    <div
                                        key={`${item.id}-${idx}`}
                                        className="flex flex-col justify-between rounded-xl p-8 bg-secondary border border-secondary-foreground/8 shadow-sm shrink-0 w-87.5 sm:w-91"
                                    >
                                        <div className="flex flex-col gap-6">
                                            <div className="flex items-center gap-1">
                                                <Star className="w-4 h-4 text-secondary-foreground fill-secondary-foreground" />
                                                <span className="text-sm font-semibold text-secondary-foreground ml-1">4.8</span>
                                            </div>

                                            <p className="text-secondary-foreground text-[15px] md:text-[16px] font-normal leading-6.5">
                                                {item.text}
                                            </p>
                                        </div>

                                        <div className="flex items-center gap-3 pt-6 mt-6 border-t border-secondary-foreground/10">
                                            <div className="relative w-10 h-10 rounded-full overflow-hidden border border-secondary-foreground/10 shrink-0">
                                                <Image
                                                    src={item.avatar}
                                                    alt={item.name}
                                                    fill
                                                    className="object-cover"
                                                />
                                            </div>
                                            <div>
                                                <p className="font-semibold text-[14px] text-secondary-foreground">
                                                    {item.name}
                                                </p>
                                                <p className="text-[12px] text-secondary-foreground/60">
                                                    {item.role}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </motion.div>
                        </div>

                    </div>
                </div>
            </section>
        </div>
    );
}