"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { 
  Instagram, 
  Facebook, 
  Mail, 
  Leaf, 
  ArrowRight, 
  ChevronUp, 
  Twitter,
  Linkedin,
  Globe
} from "lucide-react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();
  const yWatermark = useTransform(scrollY, [0, 5000], [0, -100]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navLinks = [
    { name: "The Orchard", href: "#" },
    { name: "Summer Collection", href: "#" },
    { name: "Journal", href: "#" },
    { name: "Heritage", href: "#" },
    { name: "Our Process", href: "#" }
  ];

  const conciergeLinks = [
    { name: "Shipping", href: "#" },
    { name: "Returns", href: "#" },
    { name: "Contact", href: "#" },
    { name: "Bulk Orders", href: "#" },
    { name: "Accessibility", href: "#" }
  ];

  return (
    <footer className="relative bg-[#0d1b15] pt-32 pb-12 overflow-hidden border-t border-white/5">
      {/* Brand Watermark - Luxury Aesthetic */}
      <motion.div 
        style={{ y: yWatermark }}
        className="absolute bottom-0 left-0 right-0 text-center pointer-events-none select-none z-0"
      >
        <h2 className="text-[25vw] font-serif font-black text-white/[0.02] leading-none tracking-tighter">
          RELISH
        </h2>
      </motion.div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 mb-32">
          
          {/* Brand Identity */}
          <div className="lg:col-span-5">
            <Link href="/" className="group inline-flex items-center gap-4 mb-10 transition-transform duration-500 hover:scale-[1.02]">
              <div className="w-14 h-14 bg-accent/10 border border-accent/20 rounded-2xl flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-primary transition-all duration-700 shadow-xl shadow-accent/5">
                <Leaf size={28} className="group-hover:rotate-12 transition-transform duration-500" />
              </div>
              <div>
                <span className="text-3xl font-serif font-bold text-white tracking-tight uppercase block">
                  Relish <span className="text-accent italic">Foods</span>
                </span>
                <span className="text-[9px] font-bold tracking-[4px] uppercase text-white/30">Harvested Excellence</span>
              </div>
            </Link>
            
            <p className="text-xl text-white/40 max-w-md font-serif italic mb-12 leading-relaxed">
              "Preserving the elegance of seasonal harvests since our inception. We believe in the poetry of pure, organic indulgence and the art of fine tropical flavors."
            </p>

            {/* Social Circle */}
            <div className="flex gap-4">
              {[Instagram, Facebook, Twitter, Linkedin].map((Icon, idx) => (
                <motion.a
                  key={idx}
                  href="#"
                  initial={{ opacity: 0.5 }}
                  whileHover={{ 
                    scale: 1.1, 
                    opacity: 1,
                    backgroundColor: "rgba(255, 183, 3, 0.15)",
                    borderColor: "rgba(255, 183, 3, 0.4)"
                  }}
                  className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white transition-all duration-500 group"
                >
                  <Icon size={18} className="group-hover:text-accent transition-colors" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Navigation Grid */}
          <div className="lg:col-span-3 grid grid-cols-2 gap-12">
            <div>
              <h4 className="text-[10px] font-black tracking-[5px] uppercase text-accent mb-10 opacity-80">Explore</h4>
              <ul className="flex flex-col gap-5">
                {navLinks.map((item) => (
                  <li key={item.name}>
                    <Link href={item.href} className="group relative text-[13px] font-medium tracking-wide text-white/50 hover:text-white transition-colors duration-500">
                      {item.name}
                      <span className="absolute -bottom-1 left-0 w-0 h-px bg-accent transition-all duration-500 group-hover:w-full" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-[10px] font-black tracking-[5px] uppercase text-accent mb-10 opacity-80">Concierge</h4>
              <ul className="flex flex-col gap-5">
                {conciergeLinks.map((item) => (
                  <li key={item.name}>
                    <Link href={item.href} className="group relative text-[13px] font-medium tracking-wide text-white/50 hover:text-white transition-colors duration-500">
                      {item.name}
                      <span className="absolute -bottom-1 left-0 w-0 h-px bg-accent transition-all duration-500 group-hover:w-full" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Newsletter Section */}
          <div className="lg:col-span-4">
             <div className="glass-dark p-10 rounded-[40px] border border-white/5 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-1000" />
                
                <h4 className="text-[10px] font-black tracking-[5px] uppercase text-accent mb-6">Updates</h4>
                <p className="text-[14px] font-serif italic text-white/60 mb-8 leading-relaxed">
                  Join our exclusive circle for seasonal harvest announcements and gourmet revelations.
                </p>
                
                <form className="relative mt-8" onSubmit={(e) => e.preventDefault()}>
                  <input 
                    type="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="E-mail connection" 
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 px-6 text-[13px] font-medium tracking-wide text-white placeholder:text-white/20 focus:border-accent/50 focus:bg-white/10 transition-all duration-700 outline-none backdrop-blur-md" 
                  />
                  <button className="absolute right-3 top-3 bottom-3 w-12 bg-accent text-primary rounded-xl flex items-center justify-center hover:scale-[1.05] active:scale-[0.95] transition-all shadow-lg shadow-accent/20 border border-white/10">
                    <ArrowRight size={18} />
                  </button>
                </form>

                <div className="mt-8 flex items-center gap-3 text-[10px] font-bold text-white/20 uppercase tracking-widest">
                  <Globe size={12} /> Global Distribution
                </div>
             </div>
          </div>

        </div>

        {/* Footer Bottom Bar */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex gap-10 text-[10px] font-bold tracking-[3px] uppercase text-white/20 group">
            {["Privacy", "Terms", "Cookies"].map((text) => (
              <Link key={text} href="#" className="hover:text-accent transition-colors duration-500">
                {text}
              </Link>
            ))}
          </div>

          <div className="flex flex-col items-center md:items-end gap-2 text-center md:text-right">
            <p className="text-[10px] font-bold tracking-[3px] uppercase text-white/20">
              © 2024 Relish Foods Crafted by <span className="text-accent">M.A Studio</span>
            </p>
            <p className="text-[8px] font-bold tracking-[5px] uppercase text-white/10">
              Made with pure passion for the tropics
            </p>
          </div>
        </div>
      </div>

      {/* Back to Top Toggle */}
      <AnimatePresence>
        {isScrolled && (
          <motion.button
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.8 }}
            whileHover={{ y: -5, boxShadow: "0 25px 50px -12px rgba(255, 183, 3, 0.4)" }}
            onClick={scrollToTop}
            className="fixed bottom-10 right-10 w-16 h-16 bg-accent text-primary rounded-2xl flex items-center justify-center shadow-2xl z-50 group border border-white/10"
          >
            <ChevronUp size={24} className="group-hover:-translate-y-1 transition-transform" />
            
            {/* Tooltip on hover */}
            <span className="absolute -top-12 left-1/2 -translate-x-1/2 bg-white text-primary text-[9px] font-black uppercase px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none tracking-widest whitespace-nowrap">
              Top
            </span>
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  );
};

export default Footer;
