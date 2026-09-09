"use client";

import React, { useState, useEffect } from "react";
import { animate } from "framer-motion";

export function Counter({ value, duration = 2 }: { value: number; duration?: number }) {
    const [displayValue, setDisplayValue] = useState(0);

    useEffect(() => {
        const controls = animate(0, value, {
            duration: duration,
            onUpdate: (latest: number) => setDisplayValue(Math.round(latest)),
            ease: "easeOut" as const,
        });
        return () => controls.stop();
    }, [value, duration]);

    return <span>{displayValue}%</span>;
}