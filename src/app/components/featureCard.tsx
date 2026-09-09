"use client";

import React from "react";
import { motion } from "framer-motion";
import { FeatureCardProps } from "@/lib/interface";
import { Counter } from "./counter";

export function FeatureCard({
    brandName,
    description,
    percentage,
    statLabel,
    bgColor,
    delay = 0,
}: FeatureCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay, ease: [0.21, 0.47, 0.32, 0.98] as const }}
            style={{ backgroundColor: bgColor }}
            className="flex w-full lg:w-100 p-6 md:p-8 flex-col items-start rounded-3xl"
        >
            <div className="flex items-center gap-3 mb-5">
                <h3 className="font-heading text-[22px] md:text-[24px] font-semibold leading-8 text-[#042718]">
                    {brandName}
                </h3>
            </div>

            <p className="font-sans text-[16px] md:text-[18px] font-medium leading-6 md:leading-7 text-[#042718] opacity-80 min-h-0 md:min-h-28">
                {description}
            </p>

            <div className="mt-12 md:mt-20">
                <h2 className="font-heading text-[40px] md:text-[52px] font-semibold leading-11.5 md:leading-14.5 tracking-[-1.2px] md:tracking-[-1.8px] text-[#042718]">
                    <Counter value={percentage} />
                </h2>
                <p className="mt-3 md:mt-4 font-sans text-[16px] md:text-[18px] font-normal leading-6 md:leading-7 text-[#042718] opacity-80">
                    {statLabel}
                </p>
            </div>
        </motion.div>
    );
}