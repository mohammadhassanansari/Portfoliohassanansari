// "use client" is likely not needed if imported into page.tsx but keeping consistent
"use client";

import { motion } from "framer-motion";

const socialLinks = [
    { name: "LinkedIn", url: "https://www.linkedin.com/in/hassanansari11/" },
    { name: "GitHub", url: "https://github.com/mohammadhassanansari" },
    { name: "WhatsApp", url: "https://wa.me/your-number-here" }, // Replace with actual number
];

const springConfig = { type: "spring" as const, stiffness: 120, damping: 20 };

export default function SocialDock() {
    return (
        <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ ...springConfig, delay: 0.5 }}
            className="fixed bottom-6 right-6 md:bottom-8 md:right-8 z-50 flex flex-col items-end gap-4"
        >
            {/* Availability Badge */}
            <div className="flex items-center gap-3 bg-white/5 backdrop-blur-md border border-white/10 rounded-full pl-3 pr-4 py-2 hover:bg-white/10 transition-colors cursor-default">
                <div className="relative flex items-center justify-center">
                    <div className="absolute w-2.5 h-2.5 bg-green-500 rounded-full animate-ping opacity-75"></div>
                    <div className="relative w-2 h-2 bg-green-500 rounded-full"></div>
                </div>
                <span className="text-xs font-medium tracking-wide text-white/90">
                    Available for Work
                </span>
            </div>

            {/* Social Links Dock */}
            <div className="flex items-center gap-1 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-2">
                {socialLinks.map((link) => (
                    <a
                        key={link.name}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 text-sm font-medium text-white/60 hover:text-white hover:bg-white/10 rounded-xl transition-all duration-300"
                    >
                        {link.name}
                    </a>
                ))}
            </div>
        </motion.div>
    );
}
