"use client";

import { useState, useEffect } from "react";
import { motion, type Variants } from "framer-motion";
import { ChevronRight, Globe } from "lucide-react";
import { FaFacebookF, FaLinkedinIn, FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { cn } from "@/lib/utils";
import { heroVideo } from "@/lib/data";



export default function Footer({ className }: { className?: string }) {
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setIsMounted(true), 0);
        return () => clearTimeout(timer);
    }, []);

    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.08 },
        },
    };

    const itemVariants: Variants = {
        hidden: { y: 15, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
        },
    };

    return (
        <footer className={cn("relative w-full overflow-hidden bg-zinc-950 text-zinc-100 flex flex-col items-center", className)}>
            {/* Background Video with Rich Dark Overlay */}
            <div className="absolute inset-0 z-0 opacity-30 pointer-events-none">
                {isMounted && (
                    <video
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="w-full h-full object-cover filter grayscale contrast-125"
                    >
                        <source src={heroVideo.src} type="video/mp4" />
                    </video>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/80 to-zinc-950/40" />
            </div>



            {/* FOOTER LINKS & NAVIGATION */}
            <div className="relative z-10 w-full max-w-[1280px] px-6 lg:px-12 py-16">
                <motion.div
                    className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-zinc-800/60"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={containerVariants}
                >
                    {/* Newsletter / Brand Column */}
                    <div className="lg:col-span-4 flex flex-col gap-5">
                        <motion.div variants={itemVariants} className="flex items-center gap-2.5">
                            <div className="w-8 h-8 rounded-lg bg-[var(--color-primary)] flex items-center justify-center font-bold text-[var(--color-primary-foreground)]">B</div>
                            <span className="font-bold text-xl tracking-tight text-zinc-100">BuildVertex</span>
                        </motion.div>
                        <motion.p variants={itemVariants} className="text-zinc-400 text-sm leading-relaxed max-w-sm">
                            Creating inspiring residential, commercial, and industrial spaces with unmatched quality, integrity, and attention to detail.                        </motion.p>


                    </div>

                    {/* Links Grid */}
                    <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-8 lg:pl-12">
                        {/* Services */}
                        <div className="flex flex-col gap-4">
                            <motion.h4 variants={itemVariants} className="text-sm font-semibold tracking-wider uppercase text-zinc-300">Services</motion.h4>
                            <ul className="flex flex-col gap-2.5">
                                {["Residential", "Commercial", "Renovation", "Safety & Compliance"].map((link) => (
                                    <motion.li key={link} variants={itemVariants}>
                                        <a href="#" className="text-sm text-zinc-400 hover:text-[var(--color-primary)] transition-colors flex items-center gap-1 group">
                                            <ChevronRight className="w-3.5 h-3.5 text-zinc-600 group-hover:text-[var(--color-primary)] transition-colors" />
                                            {link}
                                        </a>
                                    </motion.li>
                                ))}
                            </ul>
                        </div>

                        {/* Company */}
                        <div className="flex flex-col gap-4">
                            <motion.h4 variants={itemVariants} className="text-sm font-semibold tracking-wider uppercase text-zinc-300">Company</motion.h4>
                            <ul className="flex flex-col gap-2.5">
                                {["About Us", "Careers", "Projects", "Contact"].map((link) => (
                                    <motion.li key={link} variants={itemVariants}>
                                        <a href="#" className="text-sm text-zinc-400 hover:text-[var(--color-primary)] transition-colors flex items-center gap-1 group">
                                            <ChevronRight className="w-3.5 h-3.5 text-zinc-600 group-hover:text-[var(--color-primary)] transition-colors" />
                                            {link}
                                        </a>
                                    </motion.li>
                                ))}
                            </ul>
                        </div>

                        {/* Socials */}
                        <div className="flex flex-col gap-4 col-span-2 sm:col-span-1">
                            <motion.h4 variants={itemVariants} className="text-sm font-semibold tracking-wider uppercase text-zinc-300">Connect</motion.h4>
                            <ul className="flex flex-col gap-2.5">
                                {[
                                    { name: "Twitter / X", icon: FaXTwitter },
                                    { name: "LinkedIn", icon: FaLinkedinIn },
                                    { name: "Instagram", icon: FaInstagram },
                                    { name: "Facebook", icon: FaFacebookF },
                                ].map((social) => (
                                    <motion.li key={social.name} variants={itemVariants}>
                                        <a href="#" className="text-sm text-zinc-400 hover:text-[var(--color-primary)] transition-colors flex items-center gap-2.5">
                                            <social.icon className="w-4 h-4 text-zinc-500" />
                                            {social.name}
                                        </a>
                                    </motion.li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </motion.div>

                {/* BOTTOM UTILITY BAR */}
                <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
                    <div className="flex items-center gap-6">
                        <a href="#" className="hover:text-zinc-300 transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-zinc-300 transition-colors">Terms of Service</a>
                        <a href="#" className="hover:text-zinc-300 transition-colors">Security</a>
                    </div>

                    <div>
                        &copy; 2026 BuildVertex Inc. All rights reserved.
                    </div>

                    <div className="flex items-center gap-1.5">
                        <Globe className="w-3.5 h-3.5 text-zinc-600" />
                        <span>Designed by <a href="https://uicrafted-web.vercel.app/" target="_blank" className="text-zinc-400 hover:text-[var(--color-primary)] transition-colors ">UI Crafted</a></span>
                    </div>
                </div>
            </div>
        </footer>
    );
}


