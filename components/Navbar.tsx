'use client';

import { motion } from 'framer-motion';
import { Menu } from 'lucide-react';

export default function Navbar() {
    return (
        <motion.nav
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
            className="fixed top-0 left-0 w-full z-[100] px-8 md:px-16 py-10 flex justify-between items-center mix-blend-difference pointer-events-none"
        >
            <div className="text-white text-2xl font-black tracking-tighter pointer-events-auto cursor-pointer">
                MPD STUDIO
            </div>

            <div className="flex items-center gap-12 pointer-events-auto">
                <div className="hidden md:flex gap-10">
                    {['Works', 'About', 'Contact'].map((item) => (
                        <a
                            key={item}
                            href={`#${item.toLowerCase()}`}
                            className="text-white text-[10px] uppercase tracking-[0.3em] font-bold hover:text-blue-500 transition-colors"
                        >
                            {item}
                        </a>
                    ))}
                </div>
                <button className="text-white hover:text-blue-500 transition-colors">
                    <Menu size={24} />
                </button>
            </div>
        </motion.nav>
    );
}
