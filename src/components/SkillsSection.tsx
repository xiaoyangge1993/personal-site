"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const skills = [
    {
        name: "React & Next.js",
        description: "Expert in building scalable SSR/CSR applications with the latest features.",
        level: 95,
    },
    {
        name: "TypeScript",
        description: "Strong typing discipline for robust and maintainable codebases.",
        level: 90,
    },
    {
        name: "Tailwind CSS",
        description: "Rapid UI development with a focus on design systems and responsiveness.",
        level: 98,
    },
    {
        name: "Framer Motion",
        description: "Creating fluid, high-performance interactions and animations.",
        level: 85,
    },
    {
        name: "Node.js",
        description: "Backend development for full-stack capabilities.",
        level: 80,
    },
    {
        name: "Three.js / WebGL",
        description: "Creating immersive 3D experiences in the browser.",
        level: 75,
    },
];

export const SkillsSection = () => {
    const [activeIndex, setActiveIndex] = useState(1);

    const nextSlide = () => {
        setActiveIndex((prev) => (prev + 1) % skills.length);
    };

    const prevSlide = () => {
        setActiveIndex((prev) => (prev - 1 + skills.length) % skills.length);
    };

    return (
        <section id="skills" className="min-h-screen py-20 flex flex-col justify-center items-center overflow-hidden bg-gradient-to-b from-black to-gray-900">
            <div className="container mx-auto px-6 text-center mb-12">
                <h2 className="text-4xl md:text-5xl font-bold mb-4">Core Skills</h2>
                <p className="text-gray-400 max-w-2xl mx-auto">
                    Drag or click to explore my technical expertise.
                </p>
            </div>

            <div className="relative w-full max-w-5xl h-[500px] flex items-center justify-center perspective-1000">
                {/* Navigation Buttons */}
                <button
                    onClick={prevSlide}
                    className="absolute left-4 md:left-10 z-50 p-3 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md transition-colors text-white"
                >
                    <ChevronLeft size={24} />
                </button>
                <button
                    onClick={nextSlide}
                    className="absolute right-4 md:right-10 z-50 p-3 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md transition-colors text-white"
                >
                    <ChevronRight size={24} />
                </button>

                <div className="relative w-full h-full flex items-center justify-center transform-preserve-3d">
                    {skills.map((skill, index) => {
                        const offset = (index - activeIndex + skills.length) % skills.length;
                        // Adjust offset to handle wrap-around correctly for nearest path
                        let effectiveOffset = offset;
                        if (offset > skills.length / 2) effectiveOffset -= skills.length;
                        if (offset < -skills.length / 2) effectiveOffset += skills.length;

                        // Only render visible items to save performance and logic
                        if (Math.abs(effectiveOffset) > 2) return null;

                        const isActive = effectiveOffset === 0;

                        return (
                            <motion.div
                                key={skill.name}
                                layout
                                className={`absolute w-[300px] md:w-[350px] aspect-[3/4] p-6 rounded-2xl bg-gray-800/80 border border-white/10 backdrop-blur-xl shadow-2xl flex flex-col justify-between ${isActive ? "z-30 cursor-default" : "z-10 cursor-pointer"
                                    }`}
                                initial={false}
                                animate={{
                                    x: effectiveOffset * 320, // spacing
                                    scale: 1 - Math.abs(effectiveOffset) * 0.15,
                                    z: Math.abs(effectiveOffset) * -150,
                                    rotateY: effectiveOffset * -25, // rotate inwards
                                    opacity: 1 - Math.abs(effectiveOffset) * 0.3,
                                }}
                                transition={{
                                    type: "spring",
                                    stiffness: 100,
                                    damping: 15, // smoothness
                                }}
                                onClick={() => setActiveIndex(index)}
                                style={{ transformStyle: "preserve-3d" }}
                            >
                                {/* Card Content */}
                                <div className="flex-1 flex flex-col items-center text-center justify-start py-8">
                                    {/* Mock Icon Frame */}
                                    <div className="w-20 h-20 mb-6 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center border border-white/5 shadow-inner">
                                        <span className="text-3xl font-bold text-white">{skill.name[0]}</span>
                                    </div>

                                    <h3 className="text-2xl font-bold mb-2 text-white">{skill.name}</h3>
                                    <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                                        {skill.description}
                                    </p>
                                </div>

                                {/* Progress Bar */}
                                <div className="w-full">
                                    <div className="flex justify-between text-xs font-medium text-gray-400 mb-1">
                                        <span>Proficiency</span>
                                        <span>{skill.level}%</span>
                                    </div>
                                    <div className="h-2 w-full bg-black/50 rounded-full overflow-hidden">
                                        <motion.div
                                            className="h-full bg-gradient-to-r from-primary to-secondary"
                                            initial={{ width: 0 }}
                                            animate={{ width: `${isActive ? skill.level : 0}%` }}
                                            transition={{ duration: 1, delay: 0.2 }}
                                        />
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};
