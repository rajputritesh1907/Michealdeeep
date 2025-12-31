'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export default function Footer() {
    const [time, setTime] = useState('');

    useEffect(() => {
        const updateTime = () => {
            const now = new Date();
            setTime(now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/London' }));
        };

        updateTime();
        const interval = setInterval(updateTime, 1000);
        return () => clearInterval(interval);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer className="relative py-32 px-4 md:px-12 bg-black overflow-hidden border-t border-white/5">
            {/* Background Accent */}
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-600/10 blur-[150px] -z-10 rounded-full"></div>

            <div className="max-w-[1400px] mx-auto flex flex-col justify-between min-h-[60vh]">

                <div className="grid md:grid-cols-2 gap-20">
                    <div>
                        <motion.h2
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-6xl md:text-[8vw] font-black tracking-tighter mb-12 leading-[0.8] uppercase"
                        >
                            Let's build <br />
                            something <br />
                            <span className="text-blue-600">Legendary</span>
                        </motion.h2>

                        <div className="flex flex-wrap gap-6">
                            {['Instagram', 'LinkedIn', 'Twitter', 'Dribbble'].map((link) => (
                                <motion.a
                                    key={link}
                                    href="#"
                                    whileHover={{ y: -5 }}
                                    className="text-white/40 hover:text-white transition-colors flex items-center gap-1 text-xs uppercase tracking-widest font-bold"
                                >
                                    {link} <ArrowUpRight size={14} />
                                </motion.a>
                            ))}
                        </div>
                    </div>

                    <div className="flex flex-col justify-between items-start md:items-end">
                        <div className="text-left md:text-right">
                            <p className="text-white/30 text-xs uppercase tracking-[0.3em] mb-4 font-mono">Contact Us</p>
                            <a href="mailto:hello@mpdcreative.com" className="text-3xl md:text-5xl font-bold tracking-tighter hover:text-blue-500 transition-colors">
                                hello@mpd.studio
                            </a>
                        </div>

                        <div className="mt-20 md:mt-0 flex flex-col items-start md:items-end gap-10">
                            <motion.button
                                onClick={scrollToTop}
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center group hover:bg-white transition-colors duration-500"
                            >
                                <ArrowUpRight className="group-hover:text-black group-hover:rotate-[315deg] transition-all duration-500" />
                            </motion.button>

                            <div className="flex items-center gap-8 text-[10px] text-white/30 font-mono uppercase tracking-widest">
                                <div>LONDON, UK — {time} BST</div>
                                <div className="hidden md:block">©2024 MPD STUDIO</div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-32 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-white/20 uppercase tracking-[0.4em] font-mono">
                    <p>Designed with passion</p>
                    <p>Privacy Policy • Terms of Service</p>
                    <p className="md:hidden">©2024 MPD STUDIO</p>
                </div>
            </div>
        </footer>
    );
}
