'use client';

import Image from 'next/image';
import { motion, Variants } from 'framer-motion';
import { Star, MoreHorizontal, Crown } from 'lucide-react';

export default function Hero() {
    const titleWords = "NEW PHOTO COLLECTION".split(' ');

    const container: Variants = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.3,
            }
        }
    };

    const item: Variants = {
        hidden: { y: "100%", opacity: 0 },
        show: { y: "0%", opacity: 1, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } }
    };

    return (
        <section className="relative h-screen w-full flex items-center justify-center p-4 md:p-6 bg-[#1a1a1a]">
            {/* Background Mesh Gradient */}
            <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(12,65,255,0.05),transparent_70%)]"></div>

            {/* Main Glass Container */}
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                className="relative w-full max-w-[1500px] h-full md:h-[92vh] border border-white/20 rounded-[3rem] p-4 flex flex-col md:flex-row gap-4 overflow-hidden bg-[#2a2a2a]/30 backdrop-blur-2xl shadow-[0_32px_64px_-16px_rgba(0,0,0,0.5)]"
            >

                {/* Top Right Controls */}
                <div className="absolute top-8 right-8 z-40 flex items-center gap-3">
                    <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="bg-white text-black px-4 py-2.5 rounded-2xl shadow-lg flex items-center gap-4 cursor-pointer"
                    >
                        <Star size={20} className="fill-transparent stroke-[2px]" />
                        <MoreHorizontal size={20} />
                    </motion.div>
                </div>

                {/* Left Content Area */}
                <div className="flex-[1.3] relative pl-8 md:pl-16 flex flex-col justify-between py-12 z-20 overflow-hidden rounded-bl-[2.5rem] rounded-tl-[2.5rem]">

                    {/* Faded Background Image */}
                    <div className="absolute inset-0 z-0">
                        <Image
                            src="/images/hero.jpg"
                            alt="Background"
                            fill
                            className="object-cover opacity-10 blur-xl scale-125 grayscale"
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-[#1a1a1a] via-transparent to-transparent"></div>
                    </div>

                    {/* Main Title */}
                    <div className="relative z-20">
                        <motion.h1
                            variants={container}
                            initial="hidden"
                            animate="show"
                            className="text-[10vh] md:text-[14vh] leading-[0.85] font-bold tracking-tighter text-white select-none"
                        >
                            {titleWords.map((word, i) => (
                                <div key={i} className="overflow-hidden inline-block mr-4 py-2">
                                    <motion.span variants={item} className="inline-block italic odd:not-italic">
                                        {word}
                                    </motion.span>
                                    {i === 1 && <br />}
                                </div>
                            ))}
                        </motion.h1>

                        {/* Abstract Center Graphic with Floating Animation */}
                        <motion.div
                            animate={{
                                y: [0, -20, 0],
                                rotate: [45, 55, 45]
                            }}
                            transition={{
                                duration: 8,
                                repeat: Infinity,
                                ease: "easeInOut"
                            }}
                            className="absolute top-[10%] right-[5%] w-32 h-32 md:w-56 md:h-56 z-10 opacity-40 mix-blend-screen pointer-events-none"
                        >
                            <svg viewBox="0 0 100 100" fill="white" className="w-full h-full filter blur-[1px]">
                                <path d="M50 0 C77.6 0 100 22.4 100 50 C100 77.6 77.6 100 50 100 L50 50 Z" />
                                <path d="M0 50 C0 22.4 22.4 0 50 0 L50 50 Z" opacity="0.5" />
                            </svg>
                        </motion.div>
                    </div>

                    <div className="relative z-20 space-y-10 mt-auto">
                        <motion.p
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 1, duration: 1 }}
                            className="max-w-md text-white/50 text-sm font-light leading-relaxed tracking-wider"
                        >
                            Explore our new collection of classic and moody designs to elevate your digital presence.
                            Made with premium code and exceptional motion.
                        </motion.p>

                        <div className="flex flex-col md:flex-row items-end gap-10">
                            {/* Inset Image Card */}
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 1.2, duration: 1 }}
                                className="relative w-72 h-44 rounded-[2.5rem] overflow-hidden border border-white/10 shadow-3xl group cursor-none"
                            >
                                <Image
                                    src="/images/p1.jpg"
                                    alt="Detail"
                                    fill
                                    className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700 ease-out"
                                />
                                <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors duration-500"></div>
                            </motion.div>

                            {/* Date & Info */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 1.4, duration: 1 }}
                                className="mb-2"
                            >
                                <div className="inline-block border border-blue-500/50 bg-blue-500/10 rounded-full px-6 py-1.5 text-blue-400 text-[10px] font-bold uppercase tracking-[0.2em] backdrop-blur-md mb-6">
                                    Get a 15% Discount
                                </div>
                                <div className="text-left">
                                    <p className="text-[10px] text-white/30 uppercase tracking-[0.2em] mb-2 font-mono">Promo Period</p>
                                    <h3 className="text-4xl font-bold text-white tracking-tighter">21 — 23 MAY</h3>
                                    <div className="flex items-center gap-4 mt-4">
                                        <div className="h-[1px] w-8 bg-white/20"></div>
                                        <p className="text-[10px] text-white/40 uppercase tracking-widest font-mono">EST. 2028</p>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>

                {/* Right Large Image */}
                <div className="flex-1 relative h-[60vh] md:h-full rounded-[2.5rem] overflow-hidden border border-white/5 group">
                    <motion.div
                        initial={{ scale: 1.1, filter: 'grayscale(100%) brightness(0.5)' }}
                        animate={{ scale: 1, filter: 'grayscale(100%) brightness(0.8)' }}
                        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                        className="w-full h-full"
                    >
                        <Image
                            src="/images/hero.jpg"
                            alt="Hero Portrait"
                            fill
                            className="object-cover object-center group-hover:scale-105 transition-transform duration-[2s] ease-out"
                        />
                    </motion.div>

                    {/* Shop Now Button Overlay */}
                    <div className="absolute bottom-12 right-12">
                        <motion.button
                            whileHover={{ scale: 1.1, rotate: -5 }}
                            whileTap={{ scale: 0.9 }}
                            className="bg-white text-black px-12 py-5 rounded-full uppercase tracking-[0.2em] text-[10px] font-black hover:bg-blue-600 hover:text-white transition-all duration-300 shadow-2xl flex items-center gap-3"
                        >
                            Shop Now
                            <div className="w-1.5 h-1.5 bg-current rounded-full animate-pulse"></div>
                        </motion.button>
                    </div>

                    {/* Crown Icon Badge */}
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        className="absolute bottom-10 left-10 w-16 h-16 border border-white/10 rounded-full flex items-center justify-center backdrop-blur-md bg-white/5"
                    >
                        <Crown size={20} className="text-white/40" />
                        <div className="absolute inset-0 border-t border-blue-500/50 rounded-full scale-110"></div>
                    </motion.div>
                </div>

            </motion.div>
        </section>
    );
}
