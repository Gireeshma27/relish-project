"use client";

import React from "react";
import { motion } from "framer-motion";
import { Clock, Users, ArrowRight } from "lucide-react";

const recipes = [
  {
    id: 1,
    title: "The Artisanal Mango Lassi",
    time: "15 min",
    serves: "2",
    tag: "Signature",
    desc: "A velvety blend of organic yogurt and rare Banganapalli pulps."
  },
  {
    id: 2,
    title: "Heritage Mango Tart",
    time: "55 min",
    serves: "6",
    tag: "Boutique",
    desc: "Delicate crust meeting the nectar of sun-ripened Alphonso."
  },
  {
    id: 3,
    title: "Saffron Infused Salad",
    time: "20 min",
    serves: "4",
    tag: "Nuanced",
    desc: "A fresh garden symphony with slivers of Kesar and gold leaf."
  }
];

const Recipes = () => {
  return (
    <section id="recipes" className="py-24 bg-primary text-white overflow-hidden relative">
      {/* Background Accents */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-white/5 rounded-full blur-[100px] animate-float" />
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none bg-grain" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start mb-20 gap-8">
          <div className="max-w-3xl">
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-[10px] font-bold tracking-[8px] text-accent uppercase mb-6 block"
            >
              The Culinary Journal
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
              className="text-4xl md:text-7xl font-serif leading-[1.1]"
            >
              Epicurean <br />
              <span className="italic font-light opacity-50 text-accent">Masterpieces.</span>
            </motion.h2>
          </div>
          <p className="max-w-xs text-white/50 text-base font-sans">
            Curated inspirations for those who appreciate the finer nuances of nature's bounty.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {recipes.map((recipe, idx) => (
            <motion.div
              key={recipe.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.2, duration: 1.2, ease: "easeOut" }}
              viewport={{ once: true }}
              className="group relative"
            >
              <div className="mb-8 text-[9px] tracking-[4px] uppercase font-bold text-accent py-1.5 px-4 border border-accent/20 rounded-full inline-block">
                {recipe.tag}
              </div>
              
              <h3 className="text-3xl font-serif mb-4 group-hover:text-accent transition-colors duration-700">
                {recipe.title}
              </h3>
              
              <p className="text-base text-white/60 mb-8 font-sans leading-relaxed">
                {recipe.desc}
              </p>

              <div className="flex items-center gap-6 mb-10">
                <div className="flex items-center gap-2 text-white/40 text-[10px] tracking-[2px] uppercase font-bold">
                  <Clock size={14} />
                  {recipe.time}
                </div>
                <div className="flex items-center gap-2 text-white/40 text-[10px] tracking-[2px] uppercase font-bold">
                  <Users size={14} />
                  {recipe.serves} PERS.
                </div>
              </div>

              <motion.button 
                whileHover={{ x: 10 }}
                className="flex items-center gap-4 text-accent text-[11px] font-bold tracking-[4px] uppercase border-b border-accent/20 pb-2 hover:border-accent transition-all duration-700"
              >
                View Recipe <ArrowRight size={14} />
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Recipes;
