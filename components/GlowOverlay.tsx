'use client';

import { motion } from 'framer-motion';

export default function GlowOverlay() {
    return (
        <div className="fixed inset-0 z-50 pointer-events-none mix-blend-screen overflow-hidden">
            <motion.div
                animate={{
                    opacity: [0.15, 0.25, 0.15],
                    scale: [1, 1.1, 1]
                }}
                transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
                className="absolute inset-0 shadow-[inset_0_0_100px_rgba(12,65,255,0.15)] md:shadow-[inset_0_0_300px_rgba(12,65,255,0.3)] pointer-events-none"
            />
            {/* Soft Ambient Glows */}
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/10 blur-[120px] rounded-full animate-float"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-900/10 blur-[120px] rounded-full animate-float" style={{ animationDelay: '2s' }}></div>
        </div>
    );
}
