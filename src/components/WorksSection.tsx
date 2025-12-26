"use client";

import React from "react";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

const works = [
    {
        title: "SaaS Analytics Platform",
        description: "Enterprise-grade analytics dashboard with real-time data processing.",
        link: "analytics.example.com",
        color: "from-blue-600 to-cyan-500",
    },
    {
        title: "NFT Marketplace",
        description: "Decentralized digital art marketplace built on Ethereum.",
        link: "nft.example.com",
        color: "from-purple-600 to-pink-500",
    },
    {
        title: "Virtual Event Hall",
        description: "3D interactive venue for hosting global virtual conferences.",
        link: "events.example.com",
        color: "from-orange-500 to-red-500",
    },
];

export const WorksSection = () => {
    return (
        <section id="works" className="min-h-screen py-20 flex flex-col justify-center items-center">
            <div className="container mx-auto px-6">
                <h2 className="text-4xl md:text-5xl font-bold mb-20 text-center">
                    Featured Works
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {works.map((work, index) => (
                        <motion.div
                            key={index}
                            className="relative group perspective-1000"
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                        >
                            <motion.div
                                whileHover={{ scale: 1.05, rotateX: 5 }}
                                className="relative bg-gray-900 rounded-2xl p-8 border border-white/10 shadow-2xl h-[300px] flex flex-col justify-end overflow-visible transition-all duration-500 ease-out transform-preserve-3d"
                            >
                                {/* Floating Link Pin */}
                                <div className="absolute left-1/2 -translate-x-1/2 -top-10 w-[2px] h-0 bg-primary group-hover:h-[60px] transition-all duration-300 ease-out origin-bottom flex flex-col items-center justify-start overflow-visible z-20">
                                    {/* The Pin Top */}
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0 }}
                                        whileHover={{ opacity: 1, scale: 1 }}
                                        className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-150 absolute -top-8 whitespace-nowrap px-3 py-1 bg-white text-black text-xs font-bold rounded-full shadow-lg flex items-center gap-1"
                                    >
                                        {work.link} <ExternalLink size={10} />
                                    </motion.div>
                                </div>
                                {/* Connector Dot on Card */}
                                <div className="absolute left-1/2 -translate-x-1/2 top-0 w-2 h-2 bg-primary rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />


                                {/* Card Background Gradient */}
                                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${work.color} opacity-10 group-hover:opacity-20 transition-opacity`} />

                                <div className="relative z-10">
                                    <h3 className="text-2xl font-bold mb-2">{work.title}</h3>
                                    <p className="text-gray-400 text-sm leading-relaxed">{work.description}</p>
                                </div>
                            </motion.div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
