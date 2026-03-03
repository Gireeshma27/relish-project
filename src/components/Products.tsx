"use client";

import React from "react";
import Image, { StaticImageData } from "next/image";
import { motion } from "framer-motion";
import { Plus, Maximize, ArrowUpRight } from "lucide-react";
import banganapalli from "../../public/product_banganapalli.png";
import alphonso from "../../public/product_alphonso.png";
import kesar from "../../public/product_kesar.png";
import malgova from "../../public/product_malgova.png";

interface Product {
  id: number;
  name: string;
  vintage: string;
  price: string;
  note: string;
  emoji: string;
  image: StaticImageData;
}

const products: Product[] = [
  {
    id: 1,
    name: "Golden Banganapalli",
    vintage: "Andhra Heritage",
    price: "£18.00",
    note: "The Royal Selection",
    emoji: "🎗️",
    image: banganapalli
  },
  {
    id: 2,
    name: "Alphonso Noir",
    vintage: "Ratnagiri Coast",
    price: "£24.00",
    note: "Reserve Collection",
    emoji: "👑",
    image: alphonso
  },
  {
    id: 3,
    name: "Saffron Kesar",
    vintage: "Gir Mountains",
    price: "£21.00",
    note: "Aromatic Excellence",
    emoji: "🏺",
    image: kesar
  },
  {
    id: 4,
    name: "Antique Malgova",
    vintage: "Southern Valley",
    price: "£16.00",
    note: "Seasonal Limited",
    emoji: "📜",
    image: malgova
  }
];

const Products = () => {
  return (
    <section id="products" className="py-24 bg-white/30 backdrop-blur-sm relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl animate-float" />
      
      <div className="max-w-[1400px] mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-[10px] font-bold tracking-[6px] text-accent uppercase mb-4 block"
            >
              The Curated Collection
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-serif text-primary leading-[1.1]"
            >
              Superior Harvest <br />
              <span className="italic font-light opacity-50">& Exquisite Finds.</span>
            </motion.h2>
          </div>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            viewport={{ once: true }}
            className="max-w-xs text-foreground/60 text-base font-medium italic"
          >
            "A meticulously handpicked selection of nature's most precious jewels."
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1, duration: 1 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[4/5] rounded-[30px] overflow-hidden bg-background mb-6 shadow-sm group-hover:shadow-premium transition-all duration-700 border border-black/5">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover transition-all duration-1000 group-hover:scale-110"
                />
                
                {/* Meta / Tag */}
                <div className="absolute top-6 left-6">
                  <span className="bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full text-[9px] font-bold uppercase tracking-widest text-primary shadow-sm">
                    {product.emoji} {product.note}
                  </span>
                </div>

                {/* Actions */}
                <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-all duration-700 bg-primary/20 backdrop-blur-[2px]">
                   <button className="w-12 h-12 rounded-full bg-white text-primary flex items-center justify-center hover:bg-accent hover:text-white transition-all transform hover:scale-110 shadow-lg">
                    <Maximize size={18} />
                   </button>
                   <button className="w-12 h-12 rounded-full bg-white text-primary flex items-center justify-center hover:bg-accent hover:text-white transition-all transform hover:scale-110 shadow-lg">
                    <Plus size={18} />
                   </button>
                </div>
              </div>

              <div className="flex justify-between items-start px-2">
                <div>
                  <p className="text-[9px] uppercase tracking-[4px] font-bold text-primary/40 mb-1">{product.vintage}</p>
                  <h3 className="text-xl font-serif text-primary group-hover:text-accent transition-colors duration-500 leading-tight">{product.name}</h3>
                </div>
                <div className="text-right">
                  <p className="text-lg font-serif text-primary mb-0.5">{product.price}</p>
                  <button className="text-accent group/arr flex items-center gap-1 ml-auto">
                     <ArrowUpRight size={14} className="group-hover/arr:translate-x-1 group-hover/arr:-translate-y-1 transition-transform" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
