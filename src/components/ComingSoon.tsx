"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Bell, Calendar } from "lucide-react";

const upcomingVarieties = [
  {
    name: "Royal Dasheri",
    origin: "Malihabad Heritage",
    arrival: "Mid June",
    image: "/product_dasheri.png",
    desc: "Long, slender, and impossibly sweet. The pride of the North."
  },
  {
    name: "Exotic Langra",
    origin: "Varanasi Orchards",
    arrival: "Early July",
    image: "/product_malgova.png", // Reusing Malgova for now due to quota
    desc: "A distinct greenish hue with a fiberless, melt-in-mouth texture."
  }
];

const ComingSoon = () => {
  return (
    <section className="py-24 relative overflow-hidden bg-white/40 backdrop-blur-md">
      <div className="max-w-[1400px] mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-[10px] font-bold tracking-[8px] text-accent uppercase mb-4 block"
          >
            Awaiting the Harvest
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-serif text-primary mb-6"
          >
            Coming <span className="italic font-light opacity-60">Soon.</span>
          </motion.h2>
          <div className="w-12 h-px bg-primary/20 mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {upcomingVarieties.map((item, idx) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="group relative flex flex-col md:flex-row gap-8 items-center bg-background/50 p-8 rounded-[40px] border border-white/40 hover:shadow-premium transition-all duration-700"
            >
              <div className="relative w-full md:w-1/2 aspect-square rounded-3xl overflow-hidden shadow-lg transition-all duration-1000">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-primary/5 group-hover:bg-transparent transition-colors duration-700" />
              </div>

              <div className="w-full md:w-1/2">
                <div className="flex items-center gap-2 text-accent mb-4">
                  <Calendar size={14} />
                  <span className="text-[10px] font-bold tracking-widest uppercase">{item.arrival}</span>
                </div>
                <h3 className="text-3xl font-serif text-primary mb-4">{item.name}</h3>
                <p className="text-[9px] uppercase tracking-[4px] font-bold text-primary/30 mb-4">{item.origin}</p>
                <p className="text-sm text-foreground/60 mb-8 font-sans leading-relaxed">
                  {item.desc}
                </p>
                <button className="flex items-center gap-3 text-[11px] font-bold tracking-[2px] uppercase text-primary hover:text-accent transition-colors group/btn">
                  <div className="w-10 h-10 rounded-full border border-primary/10 flex items-center justify-center group-hover/btn:bg-primary group-hover/btn:text-white transition-all duration-500">
                    <Bell size={14} className="group-hover/btn:animate-swing" />
                  </div>
                  Notify Me
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      
      <style jsx>{`
        @keyframes swing {
          0%, 100% { transform: rotate(0deg); }
          20% { transform: rotate(15deg); }
          40% { transform: rotate(-10deg); }
          60% { transform: rotate(5deg); }
          80% { transform: rotate(-5deg); }
        }
        .animate-swing {
          animation: swing 0.5s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default ComingSoon;
