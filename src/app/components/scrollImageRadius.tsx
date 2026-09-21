"use client";

import { images } from "@/assets/assets";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export default function ScrollImageRadius() {
    const sectionRef = useRef<HTMLElement | null>(null);

    const [containerWidth, setContainerWidth] = useState(0);
    const [initialWidth, setInitialWidth] = useState(760);

    useEffect(() => {
        const updateWidth = () => {
            if (sectionRef.current) {
                setContainerWidth(sectionRef.current.offsetWidth);
            }

            setInitialWidth(window.innerWidth >= 1200 ? 1000 : 700);
        };

        updateWidth();

        window.addEventListener("resize", updateWidth);

        return () => {
            window.removeEventListener("resize", updateWidth);
        };
    }, []);

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start start", "end end"],
    });

    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 180,
        damping: 28,
        mass: 0.4,
        restDelta: 0.001,
    });

    const width = useTransform(
        smoothProgress,
        [0, 1],
        [
            Math.min(initialWidth, containerWidth),
            containerWidth,
        ]
    );

    const borderRadius = useTransform(
        smoothProgress,
        [0, 1],
        [300, 0]
    );

    return (
        <section
            ref={sectionRef}
            className="relative h-[200vh]"
        >
            <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden">
                <motion.div
                    style={{
                        width,
                        borderRadius,
                    }}
                    className="h-[65vh] overflow-hidden"
                >
                    <motion.img
                        src={images.scrollImage.src}
                        alt="Modern construction project"
                        className="h-full w-full object-cover"
                    />
                </motion.div>
            </div>
        </section>
    );
}