"use client";

import { useState, useEffect } from "react";
import { motion, type Variants } from "framer-motion";
import { ChevronRight, Globe, ArrowRight, CheckCircle2, Loader2, AlertCircle, Phone, Mail, MapPin } from "lucide-react";
import { FaFacebookF, FaLinkedinIn, FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { cn } from "@/lib/utils";
import { heroVideo } from "@/lib/data";
import Image from "next/image";
import { images } from "@/assets/assets";

export default function Footer({ className }: { className?: string }) {
    const [isMounted, setIsMounted] = useState(false);

    // Updated Consultation Form State including phone and message
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        service: "Residential",
        message: ""
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");

    useEffect(() => {
        const timer = setTimeout(() => setIsMounted(true), 0);
        return () => clearTimeout(timer);
    }, []);

    const handleFormSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setErrorMessage("");

        const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

        if (!accessKey) {
            setErrorMessage("Web3Forms access key is missing from environment variables.");
            setIsSubmitting(false);
            return;
        }

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                },
                body: JSON.stringify({
                    access_key: accessKey,
                    subject: `New Consultation: ${formData.name} - ${formData.service}`,
                    from_name: "BuildVertex Website",
                    replyto: formData.email,
                    message: `
New Consultation Request Received:

• Client Name: ${formData.name}
• Client Email: ${formData.email}
• Phone Number: ${formData.phone || "Not provided"}
• Requested Service: ${formData.service}
• Additional Message / Details: 
${formData.message || "No additional message provided."}
                    `.trim(),
                }),
            });
            const result = await response.json();

            if (result.success) {
                setIsSubmitted(true);
            } else {
                setErrorMessage(result.message || "Something went wrong. Please try again.");
            }
        } catch (error) {
            setErrorMessage("Network error. Please check your connection and try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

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

            {/* PRE-FOOTER CTA SECTION WITH FORM */}
            <div className="relative z-10 w-full max-w-[1280px] px-6 lg:px-12 pt-20 pb-12">
                <motion.div
                    className="relative overflow-hidden rounded-3xl border border-zinc-800/80 bg-zinc-900/60 p-8 sm:p-12 backdrop-blur-xl shadow-2xl"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={containerVariants}
                >
                    <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[var(--color-primary)]/10 blur-3xl pointer-events-none" />

                    <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                        <div className="lg:col-span-5 flex flex-col gap-4">
                            <motion.span variants={itemVariants} className="text-xs font-semibold tracking-widest uppercase text-[var(--color-primary)]">
                                Free Consultation
                            </motion.span>
                            <motion.h3 variants={itemVariants} className="text-2xl sm:text-4xl font-bold tracking-tight text-zinc-100">
                                Let’s bring your next project to life.
                            </motion.h3>
                            <motion.p variants={itemVariants} className="text-sm sm:text-base text-zinc-400 max-w-lg">
                                Partner with our expert engineers and designers for exceptional craftsmanship from foundation to finish. Book your consultation today.
                            </motion.p>
                        </div>

                        <motion.div variants={itemVariants} className="lg:col-span-7 w-full">
                            {isSubmitted ? (
                                <div className="flex flex-col items-center justify-center p-8 text-center rounded-2xl bg-zinc-950/50 border border-zinc-800">
                                    <CheckCircle2 className="w-12 h-12 text-[var(--color-primary)] mb-3 animate-bounce" />
                                    <h4 className="text-lg font-semibold text-zinc-100">Consultation Booked!</h4>
                                    <p className="text-sm text-zinc-400 mt-1 max-w-xs">
                                        Thank you, {formData.name}. We have received your request and will reach out to you shortly.
                                    </p>
                                    <button
                                        onClick={() => {
                                            setIsSubmitted(false);
                                            setFormData({ name: "", email: "", phone: "", service: "Residential", message: "" });
                                        }}
                                        className="mt-6 text-xs text-[var(--color-primary)] hover:underline cursor-pointer"
                                    >
                                        Book another consultation
                                    </button>
                                </div>
                            ) : (
                                <form onSubmit={handleFormSubmit} className="flex flex-col gap-3.5 bg-zinc-950/40 p-6 rounded-2xl border border-zinc-800/80 backdrop-blur-md">
                                    {errorMessage && (
                                        <div className="flex items-center gap-2 p-3 rounded-xl bg-red-950/50 border border-red-800/50 text-xs text-red-200">
                                            <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
                                            <span>{errorMessage}</span>
                                        </div>
                                    )}

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                        <div className="flex flex-col gap-1.5">
                                            <label htmlFor="name" className="text-xs font-medium text-zinc-300">Your Name</label>
                                            <input
                                                type="text"
                                                id="name"
                                                required
                                                placeholder="John Doe"
                                                value={formData.name}
                                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                className="w-full rounded-xl bg-zinc-900 border border-zinc-800 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-[var(--color-primary)] transition-colors"
                                            />
                                        </div>
                                        <div className="flex flex-col gap-1.5">
                                            <label htmlFor="email" className="text-xs font-medium text-zinc-300">Email Address</label>
                                            <input
                                                type="email"
                                                id="email"
                                                required
                                                placeholder="john@example.com"
                                                value={formData.email}
                                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                className="w-full rounded-xl bg-zinc-900 border border-zinc-800 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-[var(--color-primary)] transition-colors"
                                            />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                        <div className="flex flex-col gap-1.5">
                                            <label htmlFor="phone" className="text-xs font-medium text-zinc-300">Contact Number</label>
                                            <input
                                                type="tel"
                                                id="phone"
                                                required
                                                placeholder="+1 (555) 000-0000"
                                                value={formData.phone}
                                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                                className="w-full rounded-xl bg-zinc-900 border border-zinc-800 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-[var(--color-primary)] transition-colors"
                                            />
                                        </div>
                                        <div className="flex flex-col gap-1.5">
                                            <label htmlFor="service" className="text-xs font-medium text-zinc-300">Service Required</label>
                                            <select
                                                id="service"
                                                value={formData.service}
                                                onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                                                className="w-full rounded-xl bg-zinc-900 border border-zinc-800 px-3.5 py-2.5 text-sm text-zinc-100 focus:outline-none focus:border-[var(--color-primary)] transition-colors cursor-pointer"
                                            >
                                                <option value="Residential">Residential Construction</option>
                                                <option value="Commercial">Commercial Development</option>
                                                <option value="Renovation">Renovation & Remodeling</option>
                                                <option value="Safety">Safety & Compliance Audit</option>
                                            </select>
                                        </div>
                                    </div>

                                    <div className="flex flex-col gap-1.5">
                                        <label htmlFor="message" className="text-xs font-medium text-zinc-300">Short Message / Project Details</label>
                                        <textarea
                                            id="message"
                                            rows={3}
                                            placeholder="Tell us a bit about your project or timeline..."
                                            value={formData.message}
                                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                            className="w-full rounded-xl bg-zinc-900 border border-zinc-800 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-[var(--color-primary)] transition-colors resize-none"
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--color-primary)] px-6 py-3 text-sm font-semibold text-[var(--color-primary-foreground)] shadow-lg hover:opacity-90 disabled:opacity-50 transition-all group cursor-pointer"
                                    >
                                        {isSubmitting ? (
                                            <>
                                                <Loader2 className="w-4 h-4 animate-spin" />
                                                Sending Request...
                                            </>
                                        ) : (
                                            <>
                                                Book Consultation Now
                                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                            </>
                                        )}
                                    </button>
                                </form>
                            )}
                        </motion.div>
                    </div>
                </motion.div>
            </div>

            {/* FOOTER LINKS & NAVIGATION */}
            <div className="relative z-10 w-full max-w-[1280px] px-6 lg:px-12 py-16">
                <motion.div
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 pb-16 border-b border-zinc-800/60 items-start"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={containerVariants}
                >
                    {/* Newsletter / Brand Column with Contact Details */}
                    <div className="lg:col-span-2 flex flex-col gap-5">
                        <motion.div variants={itemVariants} className="flex items-center gap-2.5">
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
                        </motion.div>
                        <motion.p variants={itemVariants} className="text-zinc-400 text-sm leading-relaxed max-w-sm">
                            Creating inspiring residential, commercial, and industrial spaces with unmatched quality, integrity, and attention to detail.
                        </motion.p>

                        {/* BuildVertex Direct Contact Info */}
                        <motion.div variants={itemVariants} className="flex flex-col gap-3 mt-2 text-sm text-zinc-400">
                            <div className="flex items-center gap-3">
                                <Phone className="w-4 h-4 text-[var(--color-primary)] shrink-0" />
                                <a href="tel:+15551234567" className="hover:text-zinc-200 transition-colors">+1 (555) 123-4567</a>
                            </div>
                            <div className="flex items-center gap-3">
                                <Mail className="w-4 h-4 text-[var(--color-primary)] shrink-0" />
                                <a href="mailto:info@buildvertex.com" className="hover:text-zinc-200 transition-colors">info@buildvertex.com</a>
                            </div>
                            <div className="flex items-start gap-3">
                                <MapPin className="w-4 h-4 text-[var(--color-primary)] shrink-0 mt-0.5" />
                                <span>123 Construction Ave, Suite 400, Vertex City, VC 94107</span>
                            </div>
                        </motion.div>
                    </div>

                    {/* Services */}
                    <div className="flex flex-col gap-4 w-full">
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
                    <div className="flex flex-col gap-4 w-full">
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
                    <div className="flex flex-col gap-4 w-full">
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
                        <span>Designed by <a href="https://uicrafted-web.vercel.app/" target="_blank" className="text-zinc-400 hover:text-[var(--color-primary)] transition-colors">UI Crafted</a></span>
                    </div>
                </div>
            </div>
            {/* Watermark */}
            <motion.span
                aria-hidden="true"
                initial={{
                    opacity: 0,
                    y: 30,
                }}
                whileInView={{
                    opacity: 1,
                    y: 0,
                }}
                viewport={{
                    once: true,
                    amount: 0.2,
                }}
                transition={{
                    duration: 1,
                    delay: 0.2,
                    ease: "easeOut",
                }}
                className="pointer-events-none absolute inset-x-0 bottom-0 select-none text-center font-display text-[15vw] font-extrabold  leading-[0.8] text-background/3"
            >
                BuildVertex
            </motion.span>
        </footer>
    );
}