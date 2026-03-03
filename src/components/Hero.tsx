"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronRight, Play } from "lucide-react";

interface HeroProps {
  heroImageUrl: string;
}

const Hero: React.FC<HeroProps> = ({ heroImageUrl }) => {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-20 pb-16 overflow-hidden bg-background bg-grain">
      {/* Dynamic Background Accents */}
      <div className="absolute top-[10%] left-[5%] w-96 h-96 bg-accent/5 rounded-full blur-[100px] animate-float" />
      <div className="absolute bottom-[10%] right-[5%] w-[500px] h-[500px] bg-primary/2 rounded-full blur-[120px] animate-float" style={{ animationDelay: "-5s" }} />

      <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Content */}
        <div className="lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          >
            <div className="flex items-center gap-4 mb-6">
              <span className="h-px w-10 bg-primary/30" />
              <span className="text-[10px] tracking-[4px] uppercase font-bold text-primary/60">
                A Symphony of Nature
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-primary mb-6 leading-[0.9] tracking-tight">
              Pure <br />
              <span className="italic text-accent font-light">Indulgence.</span>
            </h1>
            
            <p className="text-base md:text-lg text-foreground/70 mb-10 max-w-md font-sans font-medium leading-[1.8]">
              Experience the divine harvest of hand-selected, organically nurtured boutique mangoes from our heritage orchards.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group relative bg-primary text-white text-[13px] font-bold tracking-widest uppercase px-10 py-5 rounded-full overflow-hidden shadow-xl transition-all duration-700"
              >
                <span className="relative z-10 flex items-center gap-3">
                  Discover Collection <ChevronRight size={16} className="group-hover:translate-x-2 transition-transform duration-500" />
                </span>
                <div className="absolute inset-0 bg-accent translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-soft" />
              </motion.button>

              <button className="flex items-center gap-4 text-primary font-bold tracking-widest uppercase text-[11px] hover:text-accent transition-colors duration-500">
                <div className="w-12 h-12 border border-primary/20 rounded-full flex items-center justify-center group">
                  <Play size={14} fill="currentColor" className="group-hover:scale-110 transition-transform" />
                </div>
                The Narrative
              </button>
            </div>
          </motion.div>
        </div>

        {/* Right Visuals - Asymmetrical Layout */}
        <div className="lg:col-span-6 relative h-[500px] lg:h-[650px] w-full flex items-center justify-center">
          {/* Large Image Card */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
            className="absolute top-0 right-0 w-5/6 h-[85%] rounded-[30px] overflow-hidden shadow-premium z-10 border-[8px] border-white"
          >
            <Image
              src={heroImageUrl}
              alt="Luxury Mango Collection"
              fill
              className="object-cover hover:scale-110 transition-transform duration-[3s] ease-soft"
              priority
            />
          </motion.div>

          {/* Secondary Element */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5, ease: "easeOut", delay: 1 }}
            className="absolute bottom-5 left-0 w-1/2 h-[40%] bg-accent p-8 rounded-[30px] flex flex-col justify-end shadow-xl z-20"
          >
            <h3 className="text-3xl font-serif text-primary leading-none mb-3">Summer <br /> Harvesting</h3>
            <p className="text-[10px] uppercase tracking-[2px] font-bold text-white/80">Edition 2024</p>
          </motion.div>

          {/* Floating Accents */}
          <motion.div
            animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-[20%] -left-5 w-20 h-20 bg-white/10 backdrop-blur-2xl rounded-2xl z-30 flex items-center justify-center text-3xl border border-white/20 shadow-lg"
          >
            🥭
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 opacity-20"
      >
        <span className="text-[9px] uppercase tracking-[4px] font-bold vertical-text">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-primary to-transparent" />
      </motion.div>

      <style jsx>{`
        .vertical-text {
          writing-mode: vertical-rl;
        }
      `}</style>
    </section>
  );
};

export default Hero;
