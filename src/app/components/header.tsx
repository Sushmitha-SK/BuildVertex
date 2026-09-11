"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Sparkles, Menu, X } from "lucide-react";
import { heroVideo, navItems } from "@/lib/data";
import { images } from "@/assets/assets";
import Image from "next/image";

export default function Header({ className }: { className?: string }) {
    const [isNavHovered, setIsNavHovered] = useState(false);
    const [isCTAHovered, setIsCTAHovered] = useState(false);
    const [isSecondaryCTAHovered, setIsSecondaryCTAHovered] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setIsMounted(true), 0);
        return () => clearTimeout(timer);
    }, []);

    useEffect(() => {
        if (isMobileMenuOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }
        return () => {
            document.body.style.overflow = "unset";
        };
    }, [isMobileMenuOpen]);

    return (
        <>
            <motion.section
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, ease: "easeOut" as const }}
                className={"relative w-full overflow-hidden min-h-200 lg:min-h " + (className || "")}>
                <div className="absolute inset-0 z-0">
                    {isMounted && (
                        <video
                            autoPlay
                            loop
                            muted
                            playsInline
                            className="w-full h-full object-cover"
                        >
                            <source
                                src={heroVideo.src}
                                type="video/mp4"
                            />
                        </video>
                    )}
                </div>
                <div aria-hidden="true" className="absolute inset-0 bg-linear-to-r from-black/75 via-black/55 to-black/35" />


                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 lg:pt-8 pb-12">
                    <motion.nav
                        initial={{ y: -20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.2, duration: 0.6, ease: "easeOut" as const }}
                        className="flex items-center justify-between"
                    >
                        <a
                            href="/"
                            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
                        >
                            <Image
                                src={images.logo}
                                alt="BuildVertex Logo"
                                width={220}
                                height={40}
                                priority
                            />
                        </a>

                        <ul className="hidden lg:flex items-center gap-8">
                            {navItems.map((item: string) => (
                                <li key={item}>
                                    <a
                                        href="#"
                                        className={
                                            "font-inter text-base leading-6 tracking-[-0.3px] text-primary-foreground transition-all " +
                                            (item === "Home"
                                                ? "font-bold opacity-100"
                                                : "font-normal opacity-80 hover:opacity-100 hover:font-bold")
                                        }
                                    >
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>

                        <div className="flex items-center gap-4">
                            <motion.button
                                onMouseEnter={() => setIsNavHovered(true)}
                                onMouseLeave={() => setIsNavHovered(false)}
                                layout
                                className={
                                    "hidden sm:flex items-center gap-3 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/40 group cursor-pointer relative h-11 transition-all duration-300 " +
                                    (isNavHovered ? "flex-row-reverse pl-1.5 pr-4.5" : "flex-row pl-4.5 pr-1.5")
                                }
                            >
                                <motion.span
                                    layout
                                    className="font-inter text-base font-medium leading-6 tracking-[-0.3px] text-primary-foreground"
                                >
                                    Get Started
                                </motion.span>

                                <motion.div
                                    layout
                                    className="w-8 h-8 rounded-full bg-white flex items-center justify-center relative overflow-hidden shrink-0"
                                >
                                    <motion.div
                                        animate={{
                                            x: isNavHovered ? [-20, 0] : 0,
                                            opacity: isNavHovered ? [0, 1] : 1
                                        }}
                                        transition={{ duration: 0.3, delay: isNavHovered ? 0.1 : 0 }}
                                    >
                                        <ArrowUpRight className="w-3 h-3 text-primary" />
                                    </motion.div>
                                </motion.div>
                            </motion.button>

                            <button
                                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                                className="lg:hidden p-2 text-primary bg-white/20 backdrop-blur-md rounded-full"
                            >
                                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                            </button>
                        </div>
                    </motion.nav>

                    <AnimatePresence>
                        {isMobileMenuOpen && (
                            <motion.div
                                key="mobile-menu"
                                initial={{ x: "100%" }}
                                animate={{ x: 0 }}
                                exit={{ x: "100%" }}
                                transition={{ type: "spring" as const, damping: 25, stiffness: 200 }}
                                className="fixed inset-0 z-100 lg:hidden bg-white px-6 py-8 flex flex-col gap-8"
                            >
                                <div className="flex items-center justify-between">
                                    <Image
                                        src={images.logo}
                                        alt="BuildVertex Logo"
                                        width={220}
                                        height={40}
                                        priority
                                        className="h-8 w-auto"
                                    />
                                    <button
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className="p-2 text-primary bg-primary/5 rounded-full"
                                    >
                                        <X size={24} />
                                    </button>
                                </div>

                                <ul className="flex flex-col gap-6">
                                    {navItems.map((item: string, idx: number) => (
                                        <motion.li
                                            key={item}
                                            initial={{ opacity: 0, x: 20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: 0.1 * idx, ease: "easeOut" as const }}
                                        >
                                            <a
                                                href="#"
                                                onClick={() => setIsMobileMenuOpen(false)}
                                                className="font-inter text-2xl font-semibold text-primary"
                                            >
                                                {item}
                                            </a>
                                        </motion.li>
                                    ))}
                                </ul>

                                <div className="mt-auto">
                                    <button className="w-full py-4 rounded-full bg-primary text-white font-inter font-medium text-lg">
                                        Get Started
                                    </button>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <div className="flex flex-col items-center mt-12 lg:mt-20">
                        {/* Rating Box */}
                        <motion.div
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" as const }}
                            className="flex flex-row items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/40 mb-6 whitespace-nowrap"
                        >
                            <div className="flex items-center gap-1 shrink-0">
                                <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-primary text-primary" />
                                <span className="text-sm sm:text-base lg:text-[18px] font-medium leading-7 text-white">
                                    Trusted by
                                </span>
                            </div>
                            <span className="font-inter text-sm sm:text-base lg:text-[18px] font-normal leading-7 text-white opacity-60 shrink-0">
                                120+ clients
                            </span>
                        </motion.div>

                        {/* Heading */}
                        <motion.h1
                            initial={{ y: 30, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.6, duration: 0.8, ease: "easeOut" as const }}
                            className="max-w-187.5 w-full text-center font-onest text-[40px] sm:text-[50px] lg:text-[66px] font-semibold leading-tight lg:leading-18 tracking-tight lg:tracking-[-3px]
                             text-primary-foreground"
                        >
                            Building Strong {" "}
                            <span className="font-playfair italic font-semibold text-primary-foreground opacity-50 tracking-normal lg:tracking-[-3.566px]">
                                Foundations for the
                            </span>{" "}
                            Future
                        </motion.h1>

                        {/* Subheading */}
                        <motion.p
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.8, duration: 0.8, ease: "easeOut" as const }}
                            className="max-w-157.5 w-full text-center mt-5 font-inter text-lg lg:text-[20px] 
                            font-normal leading-relaxed lg:leading-7.5 tracking-[-0.4px] text-primary-foreground"
                        >
                            Creating inspiring residential, commercial, and industrial spaces with unmatched quality, integrity, and attention to detail.
                        </motion.p>

                        {/* CTA Buttons */}
                        <motion.div
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 1, duration: 0.8, ease: "easeOut" as const }}
                            className="flex flex-col sm:flex-row items-center gap-4 mt-8 lg:mt-12"
                        >
                            {/* Primary CTA */}
                            <motion.button
                                onMouseEnter={() => setIsCTAHovered(true)}
                                onMouseLeave={() => setIsCTAHovered(false)}
                                layout
                                className={
                                    "flex items-center gap-3 py-2 rounded-full bg-primary group cursor-pointer relative h-14 border border-white/20 transition-all duration-300 " +
                                    (isCTAHovered ? "flex-row-reverse pl-2 pr-5" : "flex-row pl-5 pr-2")
                                }
                            >
                                <motion.span
                                    layout
                                    className="text-base lg:text-[18px] font-medium leading-7 text-white"
                                >
                                    Start Your Project
                                </motion.span>

                                <motion.div
                                    layout
                                    className="w-10 h-10 rounded-full bg-white flex items-center justify-center relative overflow-hidden shrink-0"
                                >
                                    <motion.div
                                        animate={{
                                            x: isCTAHovered ? [-24, 0] : 0,
                                            opacity: isCTAHovered ? [0, 1] : 1
                                        }}
                                        transition={{ duration: 0.3, delay: isCTAHovered ? 0.1 : 0 }}
                                    >
                                        <ArrowUpRight className="w-4 h-4 text-foreground" />
                                    </motion.div>
                                </motion.div>
                            </motion.button>

                            {/* Secondary CTA */}
                            <motion.button
                                onMouseEnter={() => setIsSecondaryCTAHovered(true)}
                                onMouseLeave={() => setIsSecondaryCTAHovered(false)}
                                layout
                                className={
                                    "flex items-center gap-3 py-2 rounded-full bg-white/5 backdrop-blur-sm group cursor-pointer relative h-14 border border-white/40 transition-all duration-300 " +
                                    (isSecondaryCTAHovered ? "flex-row-reverse pl-2 pr-5" : "flex-row pl-5 pr-2")
                                }
                            >
                                <motion.span
                                    layout
                                    className="text-base lg:text-[18px] font-medium leading-7 text-white"
                                >
                                    Explore Our Projects
                                </motion.span>

                                <motion.div
                                    layout
                                    className="w-10 h-10 rounded-full bg-white/10 border border-white/40 flex items-center justify-center relative overflow-hidden shrink-0"
                                >
                                    <motion.div
                                        animate={{
                                            x: isSecondaryCTAHovered ? [-24, 0] : 0,
                                            opacity: isSecondaryCTAHovered ? [0, 1] : 1
                                        }}
                                        transition={{ duration: 0.3, delay: isSecondaryCTAHovered ? 0.1 : 0 }}
                                    >
                                        <ArrowUpRight className="w-4 h-4 text-white" />
                                    </motion.div>
                                </motion.div>
                            </motion.button>
                        </motion.div>


                        {/* Bottom Branding Section */}
                        <motion.div
                            initial={{ y: 40, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 1.2, duration: 1, ease: "easeOut" as const }}
                            className="mt-10 lg:mt-45 flex flex-col items-center gap-10 w-full"
                        >
                            <div className="px-4 py-1.5 rounded-full bg-white/5 backdrop-blur-sm border border-white/20">
                                <p className="font-inter text-sm lg:text-base font-medium leading-6 tracking-[-0.3px] text-white text-center">
                                    Trusted by clients. Built on quality.
                                </p>
                            </div>

                            <div className="w-full mt-4 overflow-hidden" style={{ maskImage: "linear-gradient(to right, transparent, black 20%, black 80%, transparent)" } as React.CSSProperties}>
                                <motion.div
                                    animate={{ x: ["0%", "-50%"] }}
                                    transition={{
                                        duration: 25,
                                        ease: "linear" as const,
                                        repeat: Infinity as number
                                    }}
                                    className="flex items-center gap-12 sm:gap-16 lg:gap-24 w-fit"
                                >
                                    {["Residential Construction",
                                        "Commercial Construction",
                                        "Industrial Development",
                                        "Renovation & Remodeling",
                                        "Infrastructure Development",
                                        "Turnkey Construction",
                                        "Interior & Exterior Works",
                                        "Project Planning & Management",].map(
                                            (item) => (
                                                <div
                                                    key={item}
                                                    className="flex items-center gap-3 text-white/80 whitespace-nowrap"
                                                >
                                                    {/* <span className="w-2 h-2 rounded-full bg-white/60" /> */}
                                                    <span className="font-inter text-base lg:text-lg font-medium">
                                                        {item}
                                                    </span>
                                                </div>
                                            )
                                        )}
                                </motion.div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </motion.section>
        </>
    );
}










