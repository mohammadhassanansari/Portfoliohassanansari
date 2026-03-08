"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const navItems = ["Home", "Projects", "Skills", "Contact"];

const springPhysics = { stiffness: 120, damping: 20 };
const springTransition = { type: "spring" as const, stiffness: 120, damping: 20 };

export default function Navbar() {
    const [activeItem, setActiveItem] = useState("Home");

    return (
        <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 px-2 py-2 flex items-center gap-2">
            {navItems.map((item) => (
                <MagneticLink
                    key={item}
                    item={item}
                    isActive={activeItem === item}
                    onClick={() => setActiveItem(item)}
                />
            ))}
        </nav>
    );
}

function MagneticLink({
    item,
    isActive,
    onClick,
}: {
    item: string;
    isActive: boolean;
    onClick: () => void;
}) {
    const ref = useRef<HTMLButtonElement>(null);

    // Mouse position values
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    // Smooth springs for the pull effect
    const springX = useSpring(x, springPhysics);
    const springY = useSpring(y, springPhysics);

    const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();

        // Calculate distance from center of the button
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        // Pull factor (dividing by a larger number makes it less magnetic)
        const pullX = (e.clientX - centerX) / 3;
        const pullY = (e.clientY - centerY) / 3;

        x.set(pullX);
        y.set(pullY);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.button
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            onClick={onClick}
            style={{ x: springX, y: springY }}
            className={`relative px-6 py-2 rounded-full text-sm font-medium transition-colors duration-300 ${isActive ? "text-white" : "text-white/60 hover:text-white"
                }`}
        >
            {/* The visible text */}
            <span className="relative z-10">{item}</span>

            {/* Sliding Active Pill Background */}
            {isActive && (
                <motion.div
                    layoutId="active-pill"
                    transition={springTransition}
                    className="absolute inset-0 bg-white/10 rounded-full z-0"
                />
            )}
        </motion.button>
    );
}
