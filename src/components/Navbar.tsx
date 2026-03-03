"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ShoppingBag, Menu, X, Leaf, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHovered, setIsHovered] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Collection", href: "#products" },
    { name: "Recipes", href: "#recipes" },
    { name: "Legacy", href: "#about" },
    { name: "Journal", href: "#journal" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-1000 ease-soft ${
        isScrolled ? "py-4 px-8" : "py-10 px-12"
      }`}
    >
      <div
        className={`max-w-[1400px] mx-auto flex justify-between items-center transition-all duration-1000 ${
          isScrolled ? "glass rounded-full px-8 py-3" : "bg-transparent"
        }`}
      >
        <Link href="/" className="flex items-center gap-3 group">
          <motion.div
            whileHover={{ rotate: 15, scale: 1.1 }}
            className="w-10 h-10 border border-primary/20 rounded-xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500"
          >
            <Leaf size={18} />
          </motion.div>
          <div className="flex flex-col">
            <span className="text-xl font-serif font-bold tracking-tight text-primary leading-none uppercase">
              Relish <span className="text-accent underline decoration-primary/10 underline-offset-4">Foods</span>
            </span>
            <span className="text-[10px] tracking-[4px] font-sans uppercase opacity-50 mt-1">EST. 2024</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-12">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onMouseEnter={() => setIsHovered(link.name)}
              onMouseLeave={() => setIsHovered(null)}
              className="text-[13px] font-semibold tracking-widest uppercase relative group overflow-hidden"
            >
              <span className="block transition-transform duration-500 group-hover:-translate-y-full">
                {link.name}
              </span>
              <span className="absolute top-full left-0 block text-accent transition-transform duration-500 group-hover:-translate-y-full">
                {link.name}
              </span>
              <AnimatePresence>
                {isHovered === link.name && (
                  <motion.div
                    layoutId="navDot"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-accent rounded-full"
                  />
                )}
              </AnimatePresence>
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-6">
          <button className="hidden sm:flex items-center gap-2 text-[13px] font-bold tracking-widest text-primary hover:text-accent transition-colors duration-500 uppercase group">
            <ShoppingBag size={18} className="group-hover:-translate-y-1 transition-transform duration-500" />
            <span className="relative">
              Bag (0) 
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-accent group-hover:w-full transition-all duration-500" />
            </span>
          </button>
          
          <button className="bg-primary text-white text-[12px] font-bold tracking-[2px] uppercase px-8 py-3 rounded-full hover:bg-foreground hover:scale-105 transition-all duration-700 shadow-xl flex items-center gap-2">
            <Sparkles size={14} />
            Reserve Now
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
