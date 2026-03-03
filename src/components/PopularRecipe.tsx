"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Play, ArrowRight, Star } from "lucide-react";

const PopularRecipe = () => {
  return (
    <section className="py-24 relative overflow-hidden bg-primary/5">
      <div className="max-w-[1400px] mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Visual Side */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            viewport={{ once: true }}
            className="relative h-[500px] md:h-[600px] rounded-[50px] overflow-hidden shadow-premium group"
          >
            <Image
              src="/recipe_spotlight.png" // Conceptual placeholder
              alt="Popular Mango Recipe"
              fill
              className="object-cover transition-transform duration-[3s] group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent opacity-60" />
            
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.button 
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="w-24 h-24 rounded-full bg-white/20 backdrop-blur-xl border border-white/30 flex items-center justify-center text-white shadow-2xl group"
              >
                <div className="w-16 h-16 rounded-full bg-white text-primary flex items-center justify-center transition-transform duration-500 group-hover:scale-105">
                  <Play size={24} fill="currentColor" />
                </div>
              </motion.button>
            </div>

            <div className="absolute bottom-12 left-12 right-12 flex justify-between items-end text-white">
               <div>
                  <div className="flex items-center gap-2 mb-2 text-accent">
                    <Star size={14} fill="currentColor" />
                    <span className="text-[10px] font-bold tracking-widest uppercase">Member's Choice</span>
                  </div>
                  <h3 className="text-3xl font-serif">Aged Balsamic <br /> Mango reduction</h3>
               </div>
               <div className="text-right">
                  <p className="text-[10px] font-bold tracking-[3px] uppercase opacity-60">Watch Duration</p>
                  <p className="text-xl font-serif">12:40</p>
               </div>
            </div>
          </motion.div>

          {/* Content Side */}
          <div className="flex flex-col justify-center">
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="text-[10px] font-bold tracking-[8px] text-accent uppercase mb-6 block"
            >
              The Spotlight Recipe
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-4xl md:text-6xl font-serif text-primary mb-8 leading-[1.1]"
            >
              Most Loved <br />
              <span className="italic font-light opacity-50 underline decoration-accent/20 underline-offset-8">Creations.</span>
            </motion.h2>
            <p className="text-base text-foreground/60 mb-10 max-w-md font-sans leading-relaxed">
              Discover why our signature Mango reduction has become the centerpiece of gourmet tables across the continent. A delicate balance of acidity and sweetness.
            </p>

            <div className="space-y-6 mb-12">
               {[
                 "Heritage Ratnagiri Alphonso Foundation",
                 "12-Year Barrel Aged Balsamic Fusion",
                 "Infused with Madagascar Vanilla Pods"
               ].map((item, i) => (
                 <motion.div 
                   key={item}
                   initial={{ opacity: 0, x: 20 }}
                   whileInView={{ opacity: 1, x: 0 }}
                   transition={{ delay: 0.4 + i * 0.1 }}
                   className="flex items-center gap-4 text-[11px] font-bold tracking-widest uppercase text-primary/80"
                 >
                   <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                   {item}
                 </motion.div>
               ))}
            </div>

            <motion.button 
              whileHover={{ x: 10 }}
              className="group flex items-center gap-6 text-[12px] font-bold tracking-[4px] uppercase text-primary hover:text-accent transition-all duration-500"
            >
              Explore Full Journal <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform duration-500" />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PopularRecipe;
