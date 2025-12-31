'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function Manifesto() {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const x1 = useTransform(scrollYProgress, [0, 1], [0, -200]);
    const x2 = useTransform(scrollYProgress, [0, 1], [0, 200]);

    return (
        <section ref={containerRef} className="py-40 px-4 md:px-12 bg-black overflow-hidden border-y border-white/5">
            <div className="max-w-[1400px] mx-auto">
                <div className="flex flex-col gap-4 mb-24">
                    <motion.div style={{ x: x1 }} className="whitespace-nowrap">
                        <h2 className="text-[12vw] md:text-[10vw] font-black leading-none tracking-tighter text-white/5 uppercase">
                            Visionary Design • Innovation • Digital Art •
                        </h2>
                    </motion.div>
                    <motion.div style={{ x: x2 }} className="whitespace-nowrap">
                        <h2 className="text-[12vw] md:text-[10vw] font-black leading-none tracking-tighter text-blue-600/10 uppercase">
                            • Crafting Future • Minimalist • Premium •
                        </h2>
                    </motion.div>
                </div>

                <div className="grid md:grid-cols-2 gap-20 items-start">
                    <motion.h3
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-6xl font-bold leading-tight tracking-tighter"
                    >
                        WE BELIEVE IN THE <br />
                        <span className="italic font-serif text-blue-500">POWER</span> OF SIMPLICITY
                    </motion.h3>

                    <div className="space-y-8">
                        <motion.p
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="text-xl md:text-2xl font-light text-white/60 leading-relaxed"
                        >
                            We are a creative studio dedicated to crafting digital experiences that resonate.
                            Our approach is rooted in minimalism, functionality, and emotional connection.
                        </motion.p>
                        <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: "100%" }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.5, ease: "circOut" }}
                            className="h-[1px] bg-gradient-to-r from-blue-500 to-transparent"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
