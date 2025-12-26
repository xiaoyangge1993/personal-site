"use client";

import React from "react";
import { motion } from "framer-motion";
import clsx from "clsx";

const projects = [
    {
        title: "E-Commerce Dashboard",
        description: "A comprehensive admin dashboard for managing products and orders.",
        image: "bg-blue-500", // Using color placeholders or next/image later
        highlights: [
            "Real-time data visualization with Recharts",
            "Role-based access control (RBAC)",
            "Optimized performance with Next.js SSR",
        ],
    },
    {
        title: "Social Media App",
        description: "Connect with friends and share updates in real-time.",
        image: "bg-purple-500",
        highlights: [
            "WebSocket integration for live chat",
            "Infinite scroll with React Query",
            "Image optimization pipeline",
        ],
    },
    {
        title: "AI Content Generator",
        description: "Generate blog posts and marketing copy using AI.",
        image: "bg-green-500",
        highlights: [
            "Integration with OpenAI API",
            "Markdown editor with live preview",
            "Export to PDF/HTML feature",
        ],
    },
    {
        title: "Crypto Portfolio",
        description: "Track your cryptocurrency investments across multiple exchanges.",
        image: "bg-orange-500",
        highlights: [
            "Multi-exchange API integration",
            "Real-time price alerts",
            "Portfolio rebalancing calculator",
        ],
    },
    {
        title: "Task Management Tool",
        description: "Kanban board style task manager for teams.",
        image: "bg-pink-500",
        highlights: [
            "Drag and drop interface",
            "Team collaboration features",
            "Dark mode support",
        ],
    },
    {
        title: "Weather Forecast",
        description: "Detailed weather forecasts for any location.",
        image: "bg-cyan-500",
        highlights: [
            "Geolocation support",
            "Interactive maps",
            "7-day history graphs",
        ],
    },
];

const Meteors = ({ number = 20 }: { number?: number }) => {
    const meteors = new Array(number).fill(true);
    return (
        <>
            {meteors.map((_, idx) => (
                <span
                    key={"meteor" + idx}
                    className={clsx(
                        "animate-meteor-effect absolute top-1/2 left-1/2 h-0.5 w-0.5 rounded-[9999px] bg-slate-500 shadow-[0_0_0_1px_#ffffff10] rotate-[215deg]",
                        "before:content-[''] before:absolute before:top-1/2 before:transform before:-translate-y-[50%] before:w-[50px] before:h-[1px] before:bg-gradient-to-r before:from-[#64748b] before:to-transparent"
                    )}
                    style={{
                        top: 0,
                        left: Math.floor(Math.random() * (400 - -400) + -400) + "px",
                        animationDelay: Math.random() * (0.8 - 0.2) + 0.2 + "s",
                        animationDuration: Math.floor(Math.random() * (10 - 2) + 2) + "s",
                    }}
                ></span>
            ))}
        </>
    );
};

export const ProjectsSection = () => {
    return (
        <section id="projects" className="min-h-screen relative flex flex-col items-center py-20 overflow-hidden bg-gray-950">
            {/* Meteor Background */}
            <div className="absolute inset-0 h-full w-full overflow-hidden bg-gray-900/50">
                <Meteors number={30} />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center text-white">
                    Featured Projects
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <div key={index} className="group h-80 w-full perspective-1000 cursor-pointer">
                            <div className="relative h-full w-full transition-all duration-700 transform-preserve-3d group-hover:rotate-y-180 shadow-xl rounded-xl">

                                {/* Front Face */}
                                <div className="absolute inset-0 h-full w-full backface-hidden bg-gray-800 rounded-xl border border-white/10 overflow-hidden">
                                    {/* Placeholder content for front */}
                                    <div className={`h-40 w-full ${project.image} bg-opacity-20 flex items-center justify-center`}>
                                        <span className="text-4xl">💻</span>
                                    </div>
                                    <div className="p-6">
                                        <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
                                        <p className="text-gray-400">{project.description}</p>
                                    </div>
                                </div>

                                {/* Back Face */}
                                <div className="absolute inset-0 h-full w-full backface-hidden bg-gray-900 rounded-xl border border-primary/20 rotate-y-180 p-6 flex flex-col justify-center">
                                    <h4 className="text-xl font-bold text-primary mb-4">Highlights</h4>
                                    <ul className="space-y-3">
                                        {project.highlights.map((highlight, idx) => (
                                            <li key={idx} className="flex items-start gap-2 text-gray-300">
                                                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                                                <span className="text-sm">{highlight}</span>
                                            </li>
                                        ))}
                                    </ul>
                                    <button className="mt-6 w-full py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm font-medium transition-colors">
                                        View Details
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <style jsx global>{`
        @keyframes meteor {
          0% {
            transform: rotate(215deg) translateX(0);
            opacity: 1;
          }
          70% {
            opacity: 1;
          }
          100% {
            transform: rotate(215deg) translateX(-500px);
            opacity: 0;
          }
        }
        .animate-meteor-effect {
          animation: meteor 5s linear infinite;
        }
      `}</style>
        </section>
    );
};
