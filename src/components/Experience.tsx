"use client";

import { useRef } from "react";
import { useScroll } from "framer-motion";
import ScrollyCanvas from "./ScrollyCanvas";
import Overlay from "./Overlay";

export default function Experience() {
    const containerRef = useRef<HTMLDivElement>(null);

    // Track scroll exactly within this 500vh container
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    return (
        <div ref={containerRef} className="relative h-[500vh]">
            <ScrollyCanvas scrollProgress={scrollYProgress} />
            <Overlay scrollProgress={scrollYProgress} />
        </div>
    );
}
