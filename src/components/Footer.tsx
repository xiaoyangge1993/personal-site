"use client";

import React from "react";
import { Github, Linkedin, Rocket } from "lucide-react";

export const Footer = () => {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <footer className="relative bg-gray-950 border-t border-white/5 py-12">
            <div className="container mx-auto px-6 flex flex-col items-center justify-center gap-6">

                {/* Social Icons */}
                <div className="flex gap-6 mb-4">
                    <a href="https://github.com" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white transition-colors">
                        <Github size={24} />
                    </a>
                    <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white transition-colors">
                        <Linkedin size={24} />
                    </a>
                </div>

                {/* Text Info */}
                <div className="text-center text-gray-500 text-sm space-y-2">
                    <p>© 2024 Kevin Xiao. All rights reserved.</p>
                    <p>ICP License: 京ICP备12345678号</p>
                </div>
            </div>

            {/* Rocket Back to Top */}
            <button
                onClick={scrollToTop}
                className="fixed bottom-8 right-8 p-3 rounded-full bg-primary text-white shadow-lg hover:bg-primary/80 transition-all hover:-translate-y-1 z-50 group"
                aria-label="Back to Top"
            >
                <Rocket size={24} className="group-hover:animate-bounce" />
            </button>
        </footer>
    );
};
