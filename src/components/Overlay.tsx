"use client";

import { motion, MotionValue, useTransform } from "framer-motion";

export default function Overlay({
    scrollProgress,
}: {
    scrollProgress: MotionValue<number>;
}) {
    // Section 1: 0% scroll (fades out early)
    const opacity1 = useTransform(scrollProgress, [0, 0.1, 0.15], [1, 1, 0]);
    const y1 = useTransform(scrollProgress, [0, 0.15], [0, -100]);

    // Section 2: 30% scroll
    const opacity2 = useTransform(scrollProgress, [0.2, 0.3, 0.4, 0.45], [0, 1, 1, 0]);
    const y2 = useTransform(scrollProgress, [0.2, 0.45], [50, -100]);

    // Section 3: 60% scroll
    const opacity3 = useTransform(scrollProgress, [0.5, 0.6, 0.7, 0.8], [0, 1, 1, 0]);
    const y3 = useTransform(scrollProgress, [0.5, 0.8], [50, -100]);

    // Staggered Skills (60-70%)
    const skill1 = useTransform(scrollProgress, [0.52, 0.58, 0.7, 0.8], [0, 1, 1, 0]);
    const skill2 = useTransform(scrollProgress, [0.54, 0.60, 0.7, 0.8], [0, 1, 1, 0]);
    const skill3 = useTransform(scrollProgress, [0.56, 0.62, 0.7, 0.8], [0, 1, 1, 0]);
    const skill4 = useTransform(scrollProgress, [0.58, 0.64, 0.7, 0.8], [0, 1, 1, 0]);

    return (
        <div className="fixed top-0 left-0 w-full h-screen pointer-events-none z-10 flex flex-col justify-center px-8 md:px-24">
            {/* 01 / Year of Experience Background */}
            <motion.div
                style={{ opacity: opacity1 }}
                className="absolute inset-0 flex items-center justify-center text-center -z-10"
            >
                <span className="text-[12rem] md:text-[20rem] font-bold text-white/[0.02] whitespace-nowrap tracking-tighter">
                    01 / YOE
                </span>
            </motion.div>

            {/* Section 1 */}
            <motion.div
                style={{ opacity: opacity1, y: y1 }}
                className="absolute inset-0 flex items-center justify-center text-center"
            >
                <div>
                    <h1 className="text-5xl md:text-8xl font-bold tracking-tighter text-white mb-4">
                        Hassan.
                    </h1>
                    <p className="text-lg md:text-2xl text-white/70 font-light tracking-wide max-w-xl mx-auto">
                        Creative Developer building high-performance digital products.
                    </p>
                </div>
            </motion.div>

            {/* Section 2 */}
            <motion.div
                style={{ opacity: opacity2, y: y2 }}
                className="absolute inset-0 flex items-center justify-start text-left pl-8 md:pl-24"
            >
                <div>
                    <h2 className="text-4xl md:text-6xl max-w-2xl font-light leading-tight text-white mb-6">
                        Modern Web. <br />
                        Scalable Systems.
                    </h2>
                    <p className="text-xl text-white/70 font-light max-w-xl">
                        Specializing in the React ecosystem with a focus on UI/UX and seamless performance.
                    </p>
                </div>
            </motion.div>

            {/* Section 3 */}
            <motion.div
                style={{ opacity: opacity3, y: y3 }}
                className="absolute inset-0 flex items-center justify-end text-right pr-8 md:pr-24"
            >
                <div>
                    <h2 className="text-4xl md:text-6xl max-w-2xl font-light leading-tight text-white mb-8">
                        The Toolkit.
                    </h2>
                    <ul className="text-2xl md:text-4xl font-light text-white/80 space-y-4">
                        <motion.li style={{ opacity: skill1 }}>Next.js</motion.li>
                        <motion.li style={{ opacity: skill2 }}>TypeScript</motion.li>
                        <motion.li style={{ opacity: skill3 }}>Prisma</motion.li>
                        <motion.li style={{ opacity: skill4 }}>MongoDB</motion.li>
                    </ul>
                </div>
            </motion.div>
        </div>
    );
}
