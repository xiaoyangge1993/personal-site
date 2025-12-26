"use client";

import React from "react";
import { motion } from "framer-motion";

const keys = [
    ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
    ["A", "S", "D", "F", "G", "H", "J", "K", "L"],
    ["Z", "X", "C", "V", "B", "N", "M"],
];

const Key = ({ label, width = "w-10" }: { label: string; width?: string }) => (
    <motion.div
        whileHover={{ z: -10, scale: 0.95 }}
        className={`${width} h-10 bg-white/10 rounded-md border-b-4 border-white/5 flex items-center justify-center text-xs font-bold text-white shadow-lg backdrop-blur-sm cursor-pointer transition-colors hover:bg-white/20 hover:border-b-2`}
        style={{ transformStyle: "preserve-3d" }}
    >
        {label}
    </motion.div>
);

export const HeroSection = () => {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
            {/* Grid Background */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
            </div>

            <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10">
                {/* Left Content */}
                <div className="space-y-6 text-center lg:text-left">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="text-xl md:text-2xl text-primary font-semibold mb-2">
                            Hello, I'm
                        </h2>
                        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-4">
                            Kevin Xiao
                        </h1>
                        <p className="text-xl md:text-2xl text-gray-400 max-w-lg mx-auto lg:mx-0">
                            Frontend Developer | Pixel Perfectionist | UI/UX Enthusiast
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4, duration: 0.8 }}
                        className="flex flex-wrap gap-4 justify-center lg:justify-start"
                    >
                        <button className="px-8 py-3 bg-primary text-white rounded-full font-medium hover:bg-primary/90 transition-colors shadow-lg shadow-primary/25">
                            My Works
                        </button>
                        <button className="px-8 py-3 border border-white/20 text-white rounded-full font-medium hover:bg-white/10 transition-colors">
                            Contact Me
                        </button>
                    </motion.div>
                </div>

                {/* Right Content: 3D Keyboard */}
                <div className="relative h-[400px] flex items-center justify-center perspective-1000">
                    <motion.div
                        initial={{ rotateX: 20, rotateY: -20 }}
                        animate={{
                            rotateX: [20, 25, 20],
                            rotateY: [-20, -15, -20],
                            y: [0, -10, 0],
                        }}
                        transition={{
                            duration: 6,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                        className="relative transform-preserve-3d"
                    >
                        {/* Keyboard Base */}
                        <div className="w-[380px] h-[240px] bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-4 shadow-2xl border border-white/10 transform-preserve-3d rotate-x-12">
                            <div className="flex flex-col gap-3">
                                {/* Function Row */}
                                <div className="flex gap-2 justify-between mb-2">
                                    <Key label="ESC" width="w-12" />
                                    {[...Array(4)].map((_, i) => (
                                        <Key key={`f${i}`} label={`F${i + 1}`} width="w-8" />
                                    ))}
                                    < Key label="DEL" width="w-12" />
                                </div>

                                {keys.map((row, rowIndex) => (
                                    <div key={rowIndex} className="flex justify-center gap-2">
                                        {row.map((key) => (
                                            <Key key={key} label={key} />
                                        ))}
                                    </div>
                                ))}

                                {/* Space Row */}
                                <div className="flex justify-center gap-2 mt-1">
                                    <Key label="CMD" width="w-12" />
                                    <Key label="" width="w-48" />
                                    <Key label="CMD" width="w-12" />
                                </div>
                            </div>
                        </div>

                        {/* Ambient Glow */}
                        <div className="absolute -inset-10 bg-primary/20 blur-3xl rounded-full -z-10" />
                    </motion.div>
                </div>
            </div>
        </section>
    );
};
