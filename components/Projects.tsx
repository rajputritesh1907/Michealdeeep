'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';

const projects = [
    { id: 1, title: 'NEBULA', category: 'Brand Identity', image: '/images/p1.jpg', span: 'col-span-1' },
    { id: 2, title: 'AETHER', category: 'Web Development', image: '/images/p2.jpg', span: 'col-span-1' },
    { id: 3, title: 'CHROMA', category: 'Art Direction', image: '/images/p3.jpg', span: 'col-span-1' },
    { id: 4, title: 'ECHO', category: 'Digital Strategy', image: '/images/p4.jpg', span: 'col-span-1' },
];

interface Project {
    id: number;
    title: string;
    category: string;
    image: string;
    span: string;
}

function ProjectCard({ project, index }: { project: Project, index: number }) {
    const cardRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: cardRef,
        offset: ["start end", "end start"]
    });

    const y = useTransform(scrollYProgress, [0, 1], [0, -50]);

    return (
        <motion.div
            ref={cardRef}
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: index * 0.1 }}
            className={`group cursor-none relative ${index % 2 === 1 ? 'md:mt-32' : ''}`}
        >
            <div className="aspect-[4/5] bg-[#1a1a1a] mb-8 overflow-hidden relative rounded-3xl border border-white/5 shadow-2xl">
                <motion.div style={{ y }} className="absolute inset-0 scale-110">
                    <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover transition-all duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0 brightness-75 group-hover:brightness-100"
                    />
                </motion.div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-20 transition-opacity duration-500"></div>

                {/* Hover Reveal Info */}
                <div className="absolute bottom-10 left-10 overflow-hidden">
                    <motion.div
                        initial={{ y: "100%" }}
                        whileHover={{ y: 0 }}
                        className="flex items-center gap-4"
                    >
                        <div className="w-12 h-[1px] bg-white opacity-50"></div>
                        <span className="text-white text-[10px] uppercase tracking-[0.3em] font-mono">View Project</span>
                    </motion.div>
                </div>
            </div>
            <div className="px-2">
                <h4 className="text-4xl md:text-5xl font-bold mb-3 tracking-tighter group-hover:text-blue-500 transition-colors duration-500">{project.title}</h4>
                <div className="flex items-center gap-4 text-white/30 font-mono text-[10px] uppercase tracking-[0.2em]">
                    <span>{project.category}</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                    <span>{index + 1}.0</span>
                </div>
            </div>
        </motion.div>
    );
}

export default function Projects() {
    return (
        <section className="py-32 px-4 md:px-12 bg-black overflow-hidden">
            <div className="max-w-[1400px] mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
                    <div>
                        <motion.h3
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="text-[10px] tracking-[0.5em] uppercase text-blue-500 font-bold mb-6"
                        >
                            Selected Works
                        </motion.h3>
                        <motion.h2
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="text-5xl md:text-7xl font-bold tracking-tighter"
                        >
                            CRAFTING <br /> DIGITAL EXPERIENCES
                        </motion.h2>
                    </div>
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className="max-w-xs text-white/40 text-sm font-light leading-relaxed mb-4"
                    >
                        We push the boundaries of digital design, creating unique visual identities that resonate.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-x-20">
                    {projects.map((project, index) => (
                        <ProjectCard key={project.id} project={project} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
}
