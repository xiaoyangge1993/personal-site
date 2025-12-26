"use client";

import React from "react";
import { motion } from "framer-motion";

const experiences = [
    {
        company: "Tech Giant Corp",
        role: "Senior Frontend Engineer",
        period: "2023 - Present",
        description: "Leading the core UI library team, migrated legacy app to Next.js.",
    },
    {
        company: "Innovative Startup",
        role: "Frontend Developer",
        period: "2021 - 2023",
        description: "Built the MVP from scratch, implemented complex data visualizations.",
    },
    {
        company: "Digital Agency",
        role: "Web Developer",
        period: "2019 - 2021",
        description: "Delivered 10+ high-quality websites for enterprise clients.",
    },
    {
        company: "Freelance",
        role: "Full Stack Developer",
        period: "2018 - 2019",
        description: "Developed e-commerce solutions and custom CMS.",
    },
];

const Clock = () => {
    return (
        <div className="relative w-80 h-80 perspective-1000">
            <motion.div
                className="w-full h-full relative transform-preserve-3d"
                animate={{ rotateX: 20, rotateY: 20 }}
                transition={{ duration: 10, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
            >
                {/* Clock Face Base */}
                <div className="absolute inset-0 rounded-full border-4 border-primary/30 shadow-[0_0_50px_rgba(139,92,246,0.2)] flex items-center justify-center bg-black/40 backdrop-blur-md transform-preserve-3d">
                    {/* Inner Rings */}
                    <motion.div
                        className="absolute w-[90%] h-[90%] rounded-full border-2 border-dashed border-white/10"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    />
                    <motion.div
                        className="absolute w-[70%] h-[70%] rounded-full border border-white/5"
                        animate={{ rotate: -360 }}
                        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                    />

                    {/* Scale Marks */}
                    {[...Array(12)].map((_, i) => (
                        <div
                            key={i}
                            className="absolute w-full h-full flex justify-center pt-2"
                            style={{ transform: `rotate(${i * 30}deg)` }}
                        >
                            <div className="w-1 h-3 bg-primary/50" />
                        </div>
                    ))}

                    {/* Hands */}
                    <motion.div
                        className="absolute w-1 h-20 bg-white/80 origin-bottom rounded-full z-10 top-[calc(50%-80px)]"
                        style={{ transformOrigin: "50% 100%" }}
                        animate={{ rotate: 360 }}
                        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                    />
                    <motion.div
                        className="absolute w-1 h-28 bg-primary origin-bottom rounded-full z-10 top-[calc(50%-112px)]"
                        style={{ transformOrigin: "50% 100%" }}
                        animate={{ rotate: 360 * 12 }}
                        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                    />

                    {/* Center Cap */}
                    <div className="absolute w-4 h-4 rounded-full bg-white z-20 shadow-lg" />
                </div>

                {/* Floating Elements for Depth */}
                <motion.div
                    className="absolute -inset-10 border border-primary/10 rounded-full -z-10"
                    animate={{ rotateY: 180 }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                />
            </motion.div>
        </div>
    );
};

export const ExperienceSection = () => {
    return (
        <section id="experience" className="min-h-screen flex items-center justify-center py-20 relative">
            <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
                {/* Left: 3D Clock */}
                <div className="hidden lg:flex justify-center">
                    <Clock />
                </div>

                {/* Right: Timeline */}
                <div className="relative pl-8 border-l border-white/10 space-y-12">
                    {experiences.map((exp, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ delay: index * 0.2, duration: 0.6 }}
                            className="relative"
                        >
                            {/* Timeline Dot */}
                            <div className="absolute -left-[41px] top-0 w-5 h-5 rounded-full bg-black border-4 border-primary shadow-[0_0_10px_rgba(139,92,246,0.5)]" />

                            <div className="space-y-2">
                                <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-primary/20 text-primary border border-primary/20">
                                    {exp.period}
                                </span>
                                <h3 className="text-2xl font-bold">{exp.company}</h3>
                                <p className="text-lg text-white/80">{exp.role}</p>
                                <p className="text-gray-400 leading-relaxed">{exp.description}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
