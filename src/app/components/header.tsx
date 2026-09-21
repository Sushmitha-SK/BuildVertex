"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Sparkles, Menu, X } from "lucide-react";
import { heroServices, heroVideo, navItems } from "@/lib/data";
import { images } from "@/assets/assets";
import Image from "next/image";
import Link from "next/link";

const navLinkMap: Record<string, string> = {
    Home: "home",
    Services: "services",
    Projects: "projects",
    About: "about",
    Process: "process",
};

export default function Header({ className }: { className?: string }) {
    const [isNavHovered, setIsNavHovered] = useState(false);
    const [isCTAHovered, setIsCTAHovered] = useState(false);
    const [isSecondaryCTAHovered, setIsSecondaryCTAHovered] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isMounted, setIsMounted] = useState(false);
    const [activeItem, setActiveItem] = useState("Home");
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileCTAHovered, setIsMobileCTAHovered] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setIsMounted(true), 0);
        return () => clearTimeout(timer);
    }, []);

    useEffect(() => {
        const onScroll = () => setIsScrolled(window.scrollY > 20);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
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

    const closeMenu = useCallback(() => setIsMobileMenuOpen(false), []);

    useEffect(() => {
        if (!isMobileMenuOpen) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") closeMenu();
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [isMobileMenuOpen, closeMenu]);

    const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        setActiveItem("Home");
        const el = document.getElementById("home");
        if (el) {
            el.scrollIntoView({ behavior: "smooth", block: "start" });
        } else {
            window.scrollTo({ top: 0, behavior: "smooth" });
        }
    };


    const scrollToSection = useCallback((item: string) => {
        const id = navLinkMap[item];
        setActiveItem(item);
        if (!id) return;
        const el = document.getElementById(id);
        if (el) {
            el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    }, []);

    const handleDesktopNavClick = (
        e: React.MouseEvent<HTMLAnchorElement>,
        item: string
    ) => {
        e.preventDefault();
        scrollToSection(item);
    };

    const handleMobileNavClick = (
        e: React.MouseEvent<HTMLAnchorElement>,
        item: string
    ) => {
        e.preventDefault();
        scrollToSection(item);
        closeMenu();
    };

    return (
        <>
            <div className="fixed top-0 inset-x-0 z-100 flex justify-center transition-all duration-300 pointer-events-none">
                <motion.div
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.6, ease: "easeOut" as const }}
                    className={
                        "pointer-events-auto transition-all duration-300 ease-out " +
                        (isScrolled
                            ? "mt-4 w-[calc(100%-2rem)] max-w-5xl rounded-full bg-white/60 backdrop-blur-xl border border-white/20 shadow-lg shadow-black/10 px-5 py-2.5"
                            : "mt-0 w-full rounded-none bg-transparent border border-transparent px-4 sm:px-6 lg:px-8 py-6 lg:py-8")
                    }
                >
                    <nav className="max-w-7xl mx-auto flex items-center justify-between">
                        <Link
                            href="/"
                            onClick={handleLogoClick}
                            className="flex items-center gap-2 transition-opacity"
                        >
                            <Image
                                src={images.logo}
                                alt="BuildVertex Logo"
                                width={isScrolled ? 160 : 220}
                                height={isScrolled ? 30 : 40}
                                priority
                                className="transition-all duration-300"
                            />
                        </Link>

                        <ul className="hidden lg:flex items-center gap-8">
                            {navItems.map((item: string) => (
                                <li key={item}>
                                    <Link
                                        href={`#${navLinkMap[item] ?? ""}`}
                                        onClick={(e) => handleDesktopNavClick(e, item)}
                                        className={
                                            "text-base leading-6 tracking-[-0.3px] transition-all duration-300 " +
                                            (isScrolled ? "text-foreground" : "text-primary-foreground") + " " +
                                            (item === activeItem
                                                ? "font-semibold opacity-100"
                                                : "opacity-80 hover:opacity-100 hover:font-bold")
                                        }
                                    >
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>

                        <div className="flex items-center gap-4">

                            <motion.button
                                onMouseEnter={() => setIsNavHovered(true)}
                                onMouseLeave={() => setIsNavHovered(false)}
                                layout
                                className={
                                    "hidden sm:flex items-center gap-3 py-1.5 rounded-full backdrop-blur-sm border group cursor-pointer relative h-11 transition-all duration-300 " +
                                    (isScrolled
                                        ? "bg-foreground/5 border-foreground/10"
                                        : "bg-white/10 border-white/40") + " " +
                                    (isNavHovered ? "flex-row-reverse pl-1.5 pr-4.5" : "flex-row pl-4.5 pr-1.5")
                                }
                            >
                                <motion.span
                                    layout
                                    className={
                                        "text-base font-medium leading-6 tracking-[-0.3px] transition-colors duration-300 " +
                                        (isScrolled ? "text-foreground" : "text-primary-foreground")
                                    }
                                >
                                    Get Started
                                </motion.span>

                                <motion.div
                                    layout
                                    className={
                                        "w-8 h-8 rounded-full flex items-center justify-center relative overflow-hidden shrink-0 transition-colors duration-300 " +
                                        (isScrolled ? "bg-primary" : "bg-white")
                                    }
                                >
                                    <motion.div
                                        animate={{
                                            x: isNavHovered ? [-20, 0] : 0,
                                            opacity: isNavHovered ? [0, 1] : 1
                                        }}
                                        transition={{ duration: 0.3, delay: isNavHovered ? 0.1 : 0 }}
                                    >
                                        <ArrowUpRight
                                            className={
                                                "w-3 h-3 transition-colors duration-300 " +
                                                (isScrolled ? "text-white" : "text-primary")
                                            }
                                        />
                                    </motion.div>
                                </motion.div>
                            </motion.button>
                            <button
                                onClick={() => setIsMobileMenuOpen(true)}
                                aria-label="Open menu"
                                className="lg:hidden p-2.5 text-foreground bg-white/20 backdrop-blur-md rounded-full hover:bg-white/30 active:scale-95 transition-all"
                            >
                                <Menu size={22} />
                            </button>
                        </div>
                    </nav>
                </motion.div>
            </div>

            <AnimatePresence>
                {isMobileMenuOpen && (
                    <>
                        <motion.div
                            key="mobile-backdrop"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            onClick={closeMenu}
                            className="fixed inset-0 z-90 lg:hidden bg-black/50 backdrop-blur-sm"
                        />

                        <motion.div
                            key="mobile-menu"
                            initial={{ x: "100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "100%" }}
                            transition={{ type: "spring" as const, damping: 28, stiffness: 260 }}
                            className="fixed top-0 right-0 h-full w-full max-w-sm z-100 lg:hidden bg-white px-6 py-8 flex flex-col gap-8 shadow-2xl"
                        >
                            <div className="flex items-center justify-between">
                                <Image
                                    src={images.logo}
                                    alt="BuildVertex Logo"
                                    width={180}
                                    height={32}
                                    priority
                                />
                                <button
                                    onClick={closeMenu}
                                    aria-label="Close menu"
                                    className="p-2.5 text-foreground rounded-full hover:bg-secondary/10 active:scale-95 transition-all"
                                >
                                    <X size={22} />
                                </button>
                            </div>

                            <nav className="flex flex-col gap-1">
                                {navItems.map((item: string, idx: number) => (
                                    <motion.div
                                        key={item}
                                        initial={{ opacity: 0, x: 24 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: 24 }}
                                        transition={{ delay: 0.06 * idx + 0.1, duration: 0.35, ease: "easeOut" as const }}
                                    >
                                        <Link
                                            href={`#${navLinkMap[item] ?? ""}`}
                                            onClick={(e) => handleMobileNavClick(e, item)}
                                            className={
                                                "flex items-center justify-between py-3.5 border-b border-foreground/5 text-xl transition-colors " +
                                                (item === activeItem
                                                    ? "font-semibold text-primary"
                                                    : "text-foreground hover:text-primary")
                                            }
                                        >
                                            {item}

                                        </Link>
                                    </motion.div>
                                ))}
                            </nav>

                            <motion.div
                                initial={{ opacity: 0, y: 16 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5, duration: 0.4 }}
                                className="mt-auto flex flex-col gap-4"
                            >
                                <div className="w-full flex justify-center">
                                    <motion.button
                                        onMouseEnter={() => setIsMobileCTAHovered(true)}
                                        onMouseLeave={() => setIsMobileCTAHovered(false)}
                                        onTouchStart={() => setIsMobileCTAHovered(true)}
                                        onTouchEnd={() => setIsMobileCTAHovered(false)}
                                        layout
                                        className={
                                            "flex items-center gap-3 py-2 rounded-full bg-primary group cursor-pointer relative h-14 border border-white/20 shadow-lg shadow-primary/30 transition-all duration-300 " +
                                            (isMobileCTAHovered ? "flex-row-reverse pl-2 pr-5" : "flex-row pl-5 pr-2")
                                        }
                                    >
                                        <motion.span
                                            layout
                                            className="font-medium text-base leading-7 text-white"
                                        >
                                            Get Started
                                        </motion.span>

                                        <motion.div
                                            layout
                                            className="w-10 h-10 rounded-full bg-white flex items-center justify-center relative overflow-hidden shrink-0"
                                        >
                                            <motion.div
                                                animate={{
                                                    x: isMobileCTAHovered ? [-24, 0] : 0,
                                                    opacity: isMobileCTAHovered ? [0, 1] : 1
                                                }}
                                                transition={{ duration: 0.3, delay: isMobileCTAHovered ? 0.1 : 0 }}
                                            >
                                                <ArrowUpRight className="w-4 h-4 text-foreground" />
                                            </motion.div>
                                        </motion.div>
                                    </motion.button>
                                </div>
                                <p className="text-center text-sm text-foreground/50">
                                    Trusted by 120+ clients worldwide
                                </p>
                            </motion.div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>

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

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 lg:pt-32 pb-12">
                    <div id="home" className="flex flex-col items-center mt-12 lg:mt-20">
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
                            <span className="text-sm sm:text-base lg:text-[18px] leading-7 text-white opacity-60 shrink-0">
                                120+ clients
                            </span>
                        </motion.div>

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

                        <motion.p
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.8, duration: 0.8, ease: "easeOut" as const }}
                            className="max-w-157.5 w-full text-center mt-5 text-lg lg:text-[20px] 
                            leading-relaxed lg:leading-7.5 tracking-[-0.4px] text-primary-foreground"
                        >
                            Creating inspiring residential, commercial, and industrial spaces with unmatched quality, integrity, and attention to detail.
                        </motion.p>

                        <motion.div
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 1, duration: 0.8, ease: "easeOut" as const }}
                            className="flex flex-col sm:flex-row items-center gap-4 mt-8 lg:mt-12"
                        >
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
                                    className="font-medium text-base lg:text-[18px] leading-7 text-white"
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

                            <motion.button
                                onMouseEnter={() => setIsSecondaryCTAHovered(true)}
                                onMouseLeave={() => setIsSecondaryCTAHovered(false)}
                                layout
                                className={
                                    "flex items-center gap-3 py-2 rounded-full bg-white/5 backdrop-blur-sm group cursor-pointer relative h-14 border border-white/40 transition-all duration-300 " +
                                    (isSecondaryCTAHovered ? "flex-row-reverse pl-2 pr-5" : "flex-row pl-5 pr-2")
                                }
                                onClick={(e) => {
                                    e.preventDefault();
                                    scrollToSection("Projects");
                                }}
                            >
                                <motion.span
                                    layout
                                    className="font-medium text-base lg:text-[18px] leading-7 text-white"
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

                        <motion.div
                            initial={{ y: 40, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 1.2, duration: 1, ease: "easeOut" as const }}
                            className="mt-10 lg:mt-45 flex flex-col items-center gap-10 w-full"
                        >
                            <div className="px-4 py-1.5 rounded-full bg-white/5 backdrop-blur-sm border border-white/20">
                                <p className="text-sm lg:text-base  leading-6 tracking-[-0.3px] text-white text-center">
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
                                    {heroServices.map(
                                        (item) => (
                                            <div
                                                key={item}
                                                className="flex items-center gap-3 text-white/80 whitespace-nowrap"
                                            >
                                                <span className="text-base lg:text-lg font-medium">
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