"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/lib/data";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Services() {
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

    return (
        <section
            id="services"
            className="relative overflow-hidden bg-background px-6 py-24 text-foreground md:px-12 lg:px-20 lg:py-32">
            <div className="mx-auto max-w-7xl">
                <div className="mb-16 flex flex-col justify-between gap-8 md:mb-20 md:flex-row md:items-end">

                    <div className="max-w-2xl">
                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{
                                once: true,
                                amount: 0.5,
                            }}
                            variants={{
                                hidden: {},
                                visible: {
                                    transition: {
                                        staggerChildren: 0.08,
                                    },
                                },
                            }}>

                            <motion.div
                                variants={{
                                    hidden: {
                                        opacity: 0,
                                        y: 20,
                                    }, visible: {
                                        opacity: 1,
                                        y: 0,
                                        transition: {
                                            duration: 0.7,
                                            ease,
                                        },
                                    },
                                }}
                                className="flex items-center gap-3 mb-6 px-1">

                                <span className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
                                    Our Services
                                </span>
                            </motion.div>

                            <motion.h2
                                variants={{
                                    hidden: {
                                        opacity: 0,
                                        y: 35,
                                    },
                                    visible: {
                                        opacity: 1,
                                        y: 0,
                                        transition: {
                                            duration: 0.9,
                                            ease,
                                        },
                                    },
                                }}
                                className="text-4xl font-semibold leading-[0.95] tracking-[-0.04em] md:text-6xl"
                            >
                                Building ideas
                                <br />
                                <span className="text-foreground/30">
                                    into reality.
                                </span>
                            </motion.h2>
                        </motion.div>
                    </div>

                    <motion.p
                        initial={{
                            opacity: 0,
                            y: 25,
                        }}
                        whileInView={{
                            opacity: 1,
                            y: 0,
                        }}
                        viewport={{
                            once: true,
                        }}
                        transition={{
                            duration: 0.8,
                            delay: 0.2,
                            ease,
                        }}
                        className="max-w-sm text-sm font-light leading-7 text-foreground/55"
                    >
                        From residential developments to commercial
                        spaces, we deliver thoughtful construction with
                        precision, quality, and purpose.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

                    {services.map((service, index) => {
                        const isHovered = hoveredIndex === index;

                        return (
                            <div
                                key={service.title}
                                onMouseEnter={() =>
                                    setHoveredIndex(index)
                                }
                                onMouseLeave={() =>
                                    setHoveredIndex(null)
                                }
                            >
                               
                                <motion.article
                                    initial={{
                                        opacity: 0,
                                        y: 50,
                                    }}
                                    whileInView={{
                                        opacity: 1,
                                        y: 0,
                                    }}
                                    viewport={{
                                        once: true,
                                        amount: 0.15,
                                    }}
                                    transition={{
                                        duration: 0.8,
                                        delay: index * 0.12,
                                        ease,
                                    }}
                                    className="group relative h-105 cursor-pointer overflow-hidden rounded-4xl bg-foreground shadow-sm"
                                >
                                    <motion.div
                                        initial={{
                                            scale: 1.12,
                                        }}
                                        whileInView={{
                                            scale: 1,
                                        }}
                                        viewport={{
                                            once: true,
                                        }}
                                        transition={{
                                            duration: 1.2,
                                            delay: index * 0.12,
                                            ease,
                                        }}
                                        whileHover={{
                                            scale: 1.08,
                                            transition: {
                                                duration: 0.6,
                                                ease,
                                            },
                                        }}
                                        className="absolute inset-0"
                                    >
                                        <div
                                            className="absolute inset-0 bg-cover bg-center"
                                            style={{
                                                backgroundImage: `url(${service.image})`,
                                            }}
                                        />
                                    </motion.div>

                                    <motion.div
                                        animate={{
                                            opacity: isHovered
                                                ? 0.82
                                                : 0.68,
                                        }}
                                        transition={{
                                            duration: 0.5,
                                        }}
                                        className="absolute inset-0 bg-linear-to-t from-black via-black/20 to-transparent"
                                    />

                                    <motion.div
                                        animate={{
                                            opacity: isHovered
                                                ? 1
                                                : 0,
                                        }}
                                        transition={{
                                            duration: 0.5,
                                        }}
                                        className="absolute inset-0 bg-linear-to-t from-secondary/20 via-transparent to-transparent"
                                    />
                                    <div className="absolute left-6 right-6 top-6 z-10 flex items-start justify-between">


                                        <motion.span
                                            animate={{
                                                y: isHovered ? -3 : 0,
                                                opacity: isHovered
                                                    ? 1
                                                    : 0.6,
                                            }}
                                            className="text-xs font-medium tracking-[0.25em] text-white"
                                        >
                                            {String(index + 1).padStart(
                                                2,
                                                "0"
                                            )}
                                        </motion.span>


                                        <motion.div
                                            animate={{
                                                rotate: isHovered
                                                    ? 45
                                                    : 0,
                                                scale: isHovered
                                                    ? 1.1
                                                    : 1,
                                            }}
                                            transition={{
                                                duration: 0.5,
                                                ease,
                                            }}
                                            className={`flex h-11 w-11 items-center justify-center rounded-full border transition-colors duration-500 ${isHovered
                                                ? "border-primary bg-primary text-primary-foreground"
                                                : "border-white/30 bg-black/20 text-white backdrop-blur-md"
                                                }`}
                                        >
                                            <ArrowUpRight size={17} />
                                        </motion.div>
                                    </div>

                                    <div className="absolute bottom-0 left-0 right-0 z-10 p-6">
                                        <motion.p
                                            animate={{
                                                y: isHovered ? -5 : 0,
                                            }}
                                            transition={{
                                                duration: 0.5,
                                                ease,
                                            }}
                                            className="mb-2 text-[10px] font-semibold uppercase tracking-[0.25em] text-white/55"
                                        >
                                            Construction
                                        </motion.p>

                                        <motion.h3
                                            animate={{
                                                y: isHovered ? -6 : 0,
                                            }}
                                            transition={{
                                                duration: 0.5,
                                                ease,
                                            }}
                                            className="text-2xl font-semibold leading-tight tracking-[-0.02em] text-white"
                                        >
                                            {service.title}
                                        </motion.h3>

                                        <motion.div
                                            animate={{
                                                height: isHovered
                                                    ? "auto"
                                                    : 0,
                                                opacity: isHovered
                                                    ? 1
                                                    : 0,
                                                marginTop: isHovered
                                                    ? 14
                                                    : 0,
                                            }}
                                            transition={{
                                                duration: 0.5,
                                                ease,
                                            }}
                                            className="overflow-hidden"
                                        >
                                            <p className="max-w-xs text-xs font-light leading-6 text-white/65">
                                                {service.desc}
                                            </p>
                                        </motion.div>

                                        <motion.div
                                            animate={{
                                                opacity: isHovered
                                                    ? 1
                                                    : 0,
                                                y: isHovered ? 0 : 10,
                                            }}
                                            transition={{
                                                duration: 0.4,
                                                delay: isHovered
                                                    ? 0.05
                                                    : 0,
                                            }}
                                            className="mt-4 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-white"
                                        >
                                            <span>
                                                Explore service
                                            </span>

                                            <ArrowUpRight
                                                size={13}
                                            />
                                        </motion.div>
                                    </div>

                                    <motion.div
                                        animate={{
                                            opacity: isHovered
                                                ? 1
                                                : 0,
                                        }}
                                        transition={{
                                            duration: 0.4,
                                        }}
                                        className="pointer-events-none absolute inset-0 rounded-4xl border border-secondary/60"
                                    />
                                </motion.article>
                            </div>
                        );
                    })}
                </div>

            </div>
        </section>
    );
}