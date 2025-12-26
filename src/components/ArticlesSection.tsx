"use client";

import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

const articles = [
    {
        title: "Understanding React Server Components",
        summary: "Deep dive into the architecture of RSC and how it changes the mental model of React development.",
        image: "bg-indigo-500",
    },
    {
        title: "Mastering Tailwind CSS Grid",
        summary: "A comprehensive guide to building complex layouts with Tailwind CSS utility classes.",
        image: "bg-teal-500",
    },
    {
        title: "The Future of Web Animations",
        summary: "Exploring the capabilities of the View Transitions API and CSS Scroll-Driven Animations.",
        image: "bg-rose-500",
    },
    {
        title: "Optimizing Next.js Performance",
        summary: "Tips and tricks to improve your Core Web Vitals and user experience in Next.js apps.",
        image: "bg-amber-500",
    },
    {
        title: "TypeScript Patterns for Scale",
        summary: "Advanced TypeScript techniques to keep your codebase maintainable as it grows.",
        image: "bg-violet-500",
    },
];

const TiltCard = ({ article }: { article: typeof articles[0] }) => {
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseX = useSpring(x, { stiffness: 150, damping: 15 });
    const mouseY = useSpring(y, { stiffness: 150, damping: 15 });

    const rotateX = useTransform(mouseY, [-0.5, 0.5], ["15deg", "-15deg"]);
    const rotateY = useTransform(mouseX, [-0.5, 0.5], ["-15deg", "15deg"]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseXFromCenter = e.clientX - rect.left - width / 2;
        const mouseYFromCenter = e.clientY - rect.top - height / 2;

        x.set(mouseXFromCenter / width);
        y.set(mouseYFromCenter / height);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            style={{
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
            }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="relative w-full aspect-[3/4] rounded-xl bg-gray-800 border border-white/5 shadow-xl cursor-pointer perspective-1000"
        >
            <div
                className="absolute inset-0 rounded-xl overflow-hidden transform-preserve-3d"
                style={{ transform: "translateZ(20px)" }}
            >
                {/* Image Part */}
                <div className={`h-[50%] w-full ${article.image} relative`}>
                    <div className="absolute inset-0 bg-black/20" />
                </div>

                {/* Content Part */}
                <div className="h-[50%] p-6 bg-gray-900 flex flex-col justify-start">
                    <motion.h3
                        className="text-xl font-bold text-white mb-3 leading-tight"
                        style={{ transform: "translateZ(30px)" }}
                    >
                        {article.title}
                    </motion.h3>
                    <motion.p
                        className="text-sm text-gray-400 leading-relaxed"
                        style={{ transform: "translateZ(20px)" }}
                    >
                        {article.summary}
                    </motion.p>
                </div>

                {/* Shine Effect */}
                <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent opacity-0 hover:opacity-100 pointer-events-none transition-opacity duration-300 rounded-xl" />
            </div>
        </motion.div>
    );
};

export const ArticlesSection = () => {
    return (
        <section id="articles" className="min-h-screen py-20 bg-black flex flex-col justify-center items-center">
            <div className="container mx-auto px-6">
                <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center">
                    Latest Articles
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
                    {articles.map((article, index) => (
                        <TiltCard key={index} article={article} />
                    ))}
                </div>
            </div>
        </section>
    );
};
