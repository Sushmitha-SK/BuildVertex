"use client";

import React, { useState, useEffect } from "react";
import { animate } from "framer-motion";

type CounterProps = {
    value: number;
    duration?: number;
    suffix?: string;
};

export function Counter({
    value,
    duration = 2,
    suffix = "%",
}: CounterProps) {
    const [displayValue, setDisplayValue] = useState(0);

    useEffect(() => {
        const controls = animate(0, value, {
            duration,
            onUpdate: (latest) => setDisplayValue(Math.round(latest)),
            ease: "easeOut",
        });

        return () => controls.stop();
    }, [value, duration]);

    return (
        <span>
            {displayValue}
            {suffix}
        </span>
    );
}