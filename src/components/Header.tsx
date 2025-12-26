"use client";

import React from "react";
import { Github, Linkedin, Rocket } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

const navItems = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Works", href: "#works" },
  { name: "Articles", href: "#articles" },
];

export const Header = () => {
  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 md:px-12 backdrop-blur-md bg-transparent border-b border-white/5"
    >
      <div className="flex items-center gap-2">
        <div className="text-xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
          Kevin Xiao
        </div>
      </div>

      <nav className="hidden md:flex items-center gap-8">
        {navItems.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className="text-sm font-medium text-gray-300 transition-colors hover:text-white relative group"
          >
            {item.name}
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-secondary transition-all group-hover:w-full" />
          </Link>
        ))}
      </nav>

      <div className="flex items-center gap-4">
        <motion.a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.1, rotate: 5 }}
            className="text-gray-300 hover:text-white transition-colors"
        >
          <Github className="w-5 h-5" />
        </motion.a>
        <motion.a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.1, rotate: -5 }}
            className="text-gray-300 hover:text-white transition-colors"
        >
          <Linkedin className="w-5 h-5" />
        </motion.a>
      </div>
    </motion.header>
  );
};
