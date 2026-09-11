'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { services } from '@/lib/data';



export default function ServicesPage() {
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

    return (
        <section className="py-24 px-6 md:px-12 lg:px-20 bg-background text-slate-900">
            <div className="max-w-7xl mx-auto">

                {/* Header */}
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <span className="text-xs font-bold tracking-widest text-amber-500 uppercase block mb-3">
                        Our Services
                    </span>
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-slate-900 mb-4">
                        Our construction services
                    </h2>
                    <p className="text-slate-600 text-sm md:text-base font-light leading-relaxed">
                        We specialize in a wide range of construction services, including residential, commercial, and industrial projects.
                    </p>
                </div>

                {/* Uniform 4-column layout matching the reference image */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {services.map((service, index) => {
                        const isHovered = hoveredIndex === index;

                        return (
                            <motion.div
                                key={service.title}
                                onMouseEnter={() => setHoveredIndex(index)}
                                onMouseLeave={() => setHoveredIndex(null)}
                                initial={{ opacity: 0, y: 16 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: index * 0.1 }}
                                className="group relative rounded-3xl overflow-hidden shadow-lg h-105 cursor-pointer flex flex-col justify-end bg-slate-900"
                            >
                                {/* Background Image with Zoom on Hover */}
                                <div
                                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out"
                                    style={{
                                        backgroundImage: `url(${service.image})`,
                                        transform: isHovered ? 'scale(1.08)' : 'scale(1)',
                                    }}
                                />

                                {/* Dark Gradient Overlay */}
                                <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/30 to-transparent transition-opacity duration-300" />

                                {/* Card Content */}
                                <div className="relative z-10 p-6 flex flex-col justify-between h-full">
                                    <div className="flex justify-end">
                                        <div className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-300 ${isHovered
                                            ? 'bg-amber-500 text-white border-amber-500 rotate-45'
                                            : 'text-white border-white/30 bg-black/20 backdrop-blur-sm'
                                            }`}>
                                            <ArrowUpRight size={18} />
                                        </div>
                                    </div>

                                    <div>
                                        <h3 className="text-xl font-semibold tracking-tight text-white mb-2">
                                            {service.title}
                                        </h3>
                                        <p className="text-xs text-slate-300 font-light leading-relaxed opacity-90">
                                            {service.desc}
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>

            </div>
        </section>
    );
}