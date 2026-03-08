"use client";

import { motion, useMotionValue, useMotionTemplate } from "framer-motion";

const projects = [
    {
        title: "Full-Stack Dashboard",
        category: "Next.js & Prisma",
        description: "Enterprise admin dashboard with real-time analytics and role-based access control.",

    },
    {
        title: "E-Commerce Experience",
        category: "React & Node.js",
        description: "High-performance headless storefront featuring seamless cart mechanics.",
    },
    {
        title: "Analytics Platform",
        category: "MongoDB & Express",
        description: "Aggregating millions of data points into a sleek, dark-themed UI.",
    },
    {
        title: "Creator Portfolio",
        category: "Tailwind & Framer Motion",
        description: "Award-winning interactive portfolio with WebGL and scrollytelling.",
    },
];

export default function Projects() {
    return (
        <section className="relative z-20 min-h-screen bg-[#050505] py-32 px-8 md:px-24">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-4xl md:text-6xl font-light text-white mb-16 tracking-tight">
                    Selected Works
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {projects.map((project, index) => (
                        <ProjectCard key={index} project={project} />
                    ))}
                </div>
            </div>
        </section>
    );
}

function ProjectCard({ project }: { project: typeof projects[0] }) {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const handleMouseMove = ({ currentTarget, clientX, clientY }: React.MouseEvent) => {
        const { left, top } = currentTarget.getBoundingClientRect();
        mouseX.set(clientX - left);
        mouseY.set(clientY - top);
    };

    return (
        <div
            onMouseMove={handleMouseMove}
            className="group relative h-[400px] rounded-3xl p-8 overflow-hidden transition-all duration-500 hover:scale-[1.02] border border-white/5 bg-white/[0.02] backdrop-blur-xl"
        >
            {/* Spotlight Glow Effect tracking mouse */}
            <motion.div
                className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition duration-300 group-hover:opacity-100"
                style={{
                    background: useMotionTemplate`
                        radial-gradient(
                            600px circle at ${mouseX}px ${mouseY}px,
                            rgba(0, 112, 243, 0.15),
                            transparent 80%
                        )
                    `,
                }}
            />

            {/* Static Ambient Base Glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#0070f3]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl" />

            <div className="relative z-10 flex flex-col justify-between h-full pointer-events-none">
                <div>
                    <span className="text-sm font-semibold tracking-widest text-[#0070f3] uppercase mb-4 block group-hover:text-white transition-colors duration-300">
                        {project.category}
                    </span>
                    <h3 className="text-3xl font-light text-white mb-4">
                        {project.title}
                    </h3>
                </div>

                <p className="text-lg text-white/70 font-light leading-relaxed max-w-sm">
                    {project.description}
                </p>
            </div>

            {/* Decorative background element showing glassmorphism and Noir/Blue Theme (Shifted down and right) */}
            <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-[#0070f3]/10 rounded-full blur-3xl group-hover:bg-[#0070f3]/20 transition-colors duration-500" />
        </div>
    );
}
