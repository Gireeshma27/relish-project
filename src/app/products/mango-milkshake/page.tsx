"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { 
  motion, 
  useScroll, 
  useTransform, 
  AnimatePresence,
  useSpring,
  useInView
} from "framer-motion";
import { 
  Milk, 
  Leaf, 
  Clock, 
  Users, 
  ChevronRight, 
  ArrowLeft, 
  Zap, 
  CheckCircle2,
  Info,
  Droplets,
  Timer,
  ShieldCheck,
  Star,
  Flame,
  Wind,
  Heart,
  Sparkles,
  Lightbulb,
  ExternalLink
} from "lucide-react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Staggered Text Component
const RevealText = ({ text, className }: { text: string; className?: string }) => {
  const words = text.split(" ");
  return (
    <span className={className}>
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden mr-3">
          <motion.span
            initial={{ y: "100%" }}
            whileInView={{ y: 0 }}
            viewport={{ once: true }}
            transition={{ 
              duration: 1, 
              delay: i * 0.1,
              ease: [0.22, 1, 0.36, 1] 
            }}
            className="inline-block"
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
};

// Liquid Blob Component
const LiquidBlob = ({ className, color = "rgba(255, 183, 3, 0.12)" }: { className?: string; color?: string }) => {
  return (
    <motion.div
      animate={{
        scale: [1, 1.1, 1],
        rotate: [0, 90, 180, 270, 360],
        borderRadius: [
          "40% 60% 70% 30% / 40% 50% 60% 50%",
          "50% 50% 30% 70% / 50% 60% 40% 60%",
          "60% 40% 50% 50% / 40% 30% 70% 50%",
        ],
      }}
      transition={{
        duration: 25,
        repeat: Infinity,
        ease: "linear",
      }}
      className={`absolute filter blur-[100px] pointer-events-none z-0 ${className}`}
      style={{ backgroundColor: color }}
    />
  );
};

const MangoMilkshake = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const smoothProgress = useSpring(scrollYProgress, { stiffness: 60, damping: 25 });
  const rotateHero = useTransform(smoothProgress, [0, 0.2], [0, 5]);
  const scaleHero = useTransform(smoothProgress, [0, 0.2], [1, 1.05]);
  const opacityHero = useTransform(smoothProgress, [0, 0.2], [1, 0]);

  const ingredients = [
    { name: "Sun-Ripened Mangoes", detail: "Naturally sweet, aromatic pulp.", icon: "🥭" },
    { name: "Cold-Pressed Milk", detail: "Full cream or premium plant alternatives.", icon: "🥛" },
    { name: "Organic Nectar", detail: "Wildflower honey or pure cane sugar.", icon: "🍯" },
    { name: "Polar Crystal Ice", detail: "Triple-filtered for crispness.", icon: "❄️" },
    { name: "Madagascar Vanilla", detail: "A whisper of gourmet floral notes.", icon: "🌿" },
    { name: "Mountain Cardamom", detail: "Hand-ground for peak fragrance.", icon: "✨" },
  ];

  const benefits = [
    { 
      title: "Immunity Shield", 
      desc: "Packed with Vitamin C and A to fortify your natural defenses and keep you energized.", 
      icon: <ShieldCheck className="w-6 h-6" />,
      color: "from-amber-400/20 to-orange-500/20"
    },
    { 
      title: "Digestive Ease", 
      desc: "Rich in natural enzymes and fiber that promote smooth digestion and gut health.", 
      icon: <Wind className="w-6 h-6" />,
      color: "from-emerald-400/20 to-teal-500/20"
    },
    { 
      title: "Golden Glow", 
      desc: "Antioxidants that protect your cells and give your skin a tropical, healthy radiance.", 
      icon: <Flame className="w-6 h-6" />,
      color: "from-orange-400/20 to-rose-500/20"
    },
    { 
      title: "Heart Health", 
      desc: "Contains potassium and magnesium that support cardiovascular well-being.", 
      icon: <Heart className="w-6 h-6" />,
      color: "from-red-400/20 to-pink-500/20"
    }
  ];

  const nutrition = [
    { label: "Calories", value: "240 kcal", percent: 12 },
    { label: "Vitamin C", value: "45mg", percent: 75 },
    { label: "Fiber", value: "4g", percent: 16 },
    { label: "Protein", value: "8g", percent: 15 },
  ];

  const recipeSteps = [
    { tag: "Essence", title: "Harvest the Gold", content: "Peel and chop the ripe mangoes, discarding the pit. Ensure you select the most fragrant, sun-kissed mangoes for peak flavor.", image: "/product_dasheri.png" },
    { tag: "Fusion", title: "The Union", content: "In a blender, combine the mango chunks, milk, sugar or honey, and ice cubes. Add optional vanilla or cardamom for extra aroma.", image: "/product_kesar.png" },
    { tag: "Velvet", title: "Ethereal Smoothness", content: "Blend the ingredients until smooth and creamy, adjusting the consistency by adding more milk if needed.", image: "/recipe_spotlight.png" },
    { tag: "Balance", title: "Taste and Adjust", content: "Taste the milkshake and add more sweetener if desired. Perfect balance is key to the Relish experience.", image: "/product_malgova.png" },
    { tag: "Artistry", title: "Final Offering", content: "Pour the mango milkshake into glasses and serve immediately, garnished with a slice of mango or a sprinkle of cinnamon.", image: "/hero_mangoes_premium_1772457123429.png" },
  ];

  const variations = [
    { type: "The Vegan Reserve", detail: "Use plant-based milk to suit different dietary preferences and taste profiles. Almond or oat milk provides a subtle nutty undertone.", badge: "Vegan" },
    { type: "Dairy-Free Tropical", detail: "From plant-based milk to creamy coconut milk, there is a mango milkshake recipe for everyone to enjoy without dairy.", badge: "Dairy-Free" },
    { type: "Protein-Packed", detail: "Add Greek yogurt or protein powder for an extra boost of nutrition, making it a perfect post-workout treat.", badge: "Performance" },
  ];

  const relatedPosts = [
    { title: "Mango Kulfi", link: "/recipe/mango-kulfi", image: "/product_alphonso.png" },
    { title: "Aamras Special", link: "/recipe/aamras", image: "/product_banganapalli.png" },
    { title: "Mango Jam", link: "/recipe/mango-jam", image: "/recipe_spotlight.png" },
    { title: "Mango Thokku", link: "/recipe/mango-thokku", image: "/product_dasheri.png" },
  ];

  return (
    <main ref={containerRef} className="min-h-screen bg-background text-primary selection:bg-accent selection:text-white bg-grain overflow-hidden scroll-smooth">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/hero_mangoes_premium_1772457123429.png"
            alt="Atmosphere"
            fill
            className="object-cover opacity-[0.03] scale-110 pointer-events-none"
          />
        </div>
        
        <LiquidBlob className="top-[-10%] right-[-10%] w-[600px] h-[600px]" color="rgba(255, 183, 3, 0.08)" />
        <LiquidBlob className="bottom-[-20%] left-[-10%] w-[700px] h-[700px]" color="rgba(27, 67, 50, 0.04)" />

        <motion.div 
          style={{ rotate: rotateHero, scale: scaleHero, opacity: opacityHero }}
          className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none"
        >
          <div className="relative w-[80vw] h-[80vh] opacity-10">
             <Image
                src="/hero_mangoes_premium_1772457123429.png"
                alt="Product Background"
                fill
                className="object-contain grayscale blur-[4px]"
             />
          </div>
        </motion.div>

        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <Link href="/" className="group inline-flex items-center gap-2 text-accent text-[10px] font-bold uppercase tracking-[6px] mb-12 py-2 px-6 rounded-full border border-accent/20 hover:bg-accent hover:text-white transition-all duration-700">
              <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" /> 
              Relish Classics
            </Link>
          </motion.div>

          <h1 className="text-[12vw] md:text-[8vw] font-serif leading-[0.85] mb-8 tracking-tighter">
            <RevealText text="MANGO" className="block text-primary" />
            <motion.span 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6, duration: 1.2 }}
              className="block italic font-light text-accent text-[14vw] md:text-[10vw] ml-[10vw] md:ml-[15vw] -mt-[4vw]"
            >
              Milkshake
            </motion.span>
          </h1>

          <motion.div
             initial={{ opacity: 0, scale: 0.9 }}
             animate={{ opacity: 1, scale: 1 }}
             transition={{ delay: 1, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
             className="relative w-64 md:w-96 aspect-square -mt-20 mx-auto z-20"
          >
             <motion.div 
               animate={{ y: [0, -15, 0] }}
               transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
               className="relative w-full h-full drop-shadow-[0_45px_45px_rgba(0,0,0,0.15)]"
             >
               <Image
                  src="/product_banganapalli.png"
                  alt="Mango Milkshake Main"
                  fill
                  className="object-contain"
               />
             </motion.div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4, duration: 1.5 }}
            className="max-w-xl mx-auto text-foreground/50 text-lg md:text-xl font-medium italic mt-8 leading-relaxed"
          >
            "A classic and beloved beverage that combines the luscious sweetness of ripe mangoes with creamy richness."
          </motion.p>
        </div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-20 text-[9px] uppercase tracking-[4px] font-bold"
        >
          <div className="w-px h-12 bg-primary" />
          Scroll
        </motion.div>
      </section>

      {/* Introduction Section (Phase 5) */}
      <section className="py-24 relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <span className="text-accent text-[11px] font-bold uppercase tracking-[8px]">The Tropical Indulgence</span>
            <p className="text-2xl md:text-3xl font-serif text-primary leading-tight italic opacity-70">
              "This indulgent treat is perfect for enjoying the tropical flavors of mango in a refreshing and satisfying drink. In this article, we'll explore the benefits, recipe, and tips for this delightful beverage."
            </p>
            <div className="w-20 h-px bg-accent/30 mx-auto" />
            <p className="text-lg text-primary/50 leading-relaxed font-light">
              Mango milkshake is a classic and beloved beverage that combines the luscious sweetness of ripe mangoes with the creamy richness of milk. Whether it's a sunny afternoon or a quiet evening, this drink is a perfect treat for any time of the day.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Dynamic Benefits Section */}
      <section className="py-40 relative overflow-hidden bg-primary text-white">
        <div className="absolute inset-0 opacity-[0.04]">
          <Image src="/product_kesar.png" alt="BG" fill className="object-cover grayscale" />
        </div>

        <LiquidBlob className="top-1/4 right-0 w-[800px] h-[800px] opacity-10" color="#ffb703" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-24 items-center">
            <div>
              <motion.span 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                className="text-[10px] font-bold tracking-[8px] text-accent uppercase mb-6 block"
              >
                Superfood Alchemy
              </motion.span>
              <h2 className="text-5xl md:text-8xl font-serif mb-8 leading-tight tracking-tighter">
                Health in <br />
                <span className="italic font-light text-accent/50">Every Drop.</span>
              </h2>
              <p className="text-white/40 text-lg italic mb-12 max-w-lg leading-relaxed">
                Mangoes are not only delicious but also packed with essential nutrients. When blended with milk, they create a creamy and flavorful drink that is both satisfying and nutritious.
              </p>
              
              <div className="grid gap-6">
                {benefits.map((benefit, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="p-8 rounded-[32px] bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-700 flex gap-6 items-start"
                  >
                    <div className={`p-4 rounded-2xl bg-gradient-to-br ${benefit.color} border border-white/10 shadow-lg`}>
                      {benefit.icon}
                    </div>
                    <div>
                      <h4 className="text-2xl font-serif text-accent mb-2">{benefit.title}</h4>
                      <p className="text-white/50 leading-relaxed text-sm">{benefit.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                className="aspect-[4/5] rounded-[60px] overflow-hidden shadow-2xl relative"
              >
                <Image src="/hero_mangoes_premium_1772457123429.png" alt="Nutrient Dense" fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent" />
                
                <div className="absolute bottom-8 left-8 right-8 md:bottom-12 md:left-12 md:right-12">
                   <div className="glass p-8 md:p-10 rounded-[40px] text-primary backdrop-blur-3xl bg-white/80">
                      <h3 className="text-2xl font-serif mb-8 flex items-center gap-2">
                        <Zap className="text-accent fill-accent" size={20} /> Nutrition Insight
                      </h3>
                      <div className="grid grid-cols-2 gap-6 md:gap-8">
                        {nutrition.map((item, i) => (
                          <div key={i} className="space-y-2">
                            <div className="flex justify-between text-[9px] font-bold uppercase tracking-widest opacity-60">
                              <span>{item.label}</span>
                              <span>{item.value}</span>
                            </div>
                            <div className="h-1 bg-primary/10 rounded-full overflow-hidden">
                              <motion.div initial={{ width: 0 }} whileInView={{ width: `${item.percent}%` }} transition={{ duration: 2 }} className="h-full bg-accent" />
                            </div>
                          </div>
                        ))}
                      </div>
                   </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Ingredients Section */}
      <section className="py-40 relative">
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1/3 h-2/3 opacity-[0.02] pointer-events-none">
          <Image src="/product_malgova.png" alt="Leaves" fill className="object-contain" />
        </div>

        <div className="container mx-auto px-6">
          <div className="text-center mb-32">
             <motion.span initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="text-accent text-[11px] font-bold uppercase tracking-[8px] mb-6 block">The Checklist</motion.span>
             <motion.h2 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} className="text-6xl md:text-9xl font-serif text-primary">
               The <span className="italic font-light opacity-30">Pure</span> List.
             </motion.h2>
             <p className="max-w-xl mx-auto mt-12 text-lg text-primary/50 font-light italic">
               To make mango milkshake, you will need ripe mangoes, milk (or a dairy-free alternative), sugar or honey, and ice cubes. Simple, smooth, and creamy.
             </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 max-w-[85vw] mx-auto">
             {ingredients.map((ing, i) => (
               <motion.div
                 key={i}
                 initial={{ opacity: 0, y: 30 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 transition={{ delay: i * 0.1 }}
                 whileHover={{ y: -15 }}
                 className="group relative p-12 rounded-[50px] bg-white shadow-premium border border-black/5 hover:border-accent/40 transition-all duration-700"
               >
                 <div className="text-6xl mb-8 group-hover:scale-110 transition-transform block filter drop-shadow-sm">{ing.icon}</div>
                 <h3 className="text-3xl font-serif mb-4 text-primary">{ing.name}</h3>
                 <p className="text-foreground/40 text-base leading-relaxed">{ing.detail}</p>
                 <div className="absolute top-8 right-8 w-12 h-12 rounded-full border border-primary/5 flex items-center justify-center text-primary/10 group-hover:text-accent group-hover:border-accent transition-all">
                    <ChevronRight size={18} />
                 </div>
               </motion.div>
             ))}
          </div>
        </div>
      </section>

      {/* Crafting Perfection Section - Zigzag Layout */}
      <section className="py-40 bg-background relative z-10 overflow-hidden">
        <div className="max-w-[85vw] mx-auto px-6">
          <div className="text-center mb-40">
            <motion.span initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="text-accent text-[12px] font-bold uppercase tracking-[10px] mb-8 block">The Master Ritual</motion.span>
            <h2 className="text-7xl md:text-[10vw] font-serif text-primary leading-none tracking-tighter">
              Crafting <span className="italic font-light opacity-30">Perfection.</span>
            </h2>
            <div className="w-40 h-px bg-accent/30 mx-auto mt-12 mb-8" />
            <p className="text-2xl text-primary/40 font-light italic max-w-2xl mx-auto leading-relaxed">
              "Precision in every pulse ensures the perfect velvet texture. Follow these steps for the ultimate Relish experience."
            </p>
          </div>

          <div className="space-y-40 md:space-y-64">
            {recipeSteps.map((step, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 100 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 1.2 }} viewport={{ once: true, margin: "-100px" }} className="w-full">
                <div className={`flex flex-col ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-16 md:gap-32`}>
                   <div className={`w-full md:w-1/2 ${i % 2 === 0 ? 'text-left' : 'text-right'}`}>
                      <div className={`mb-10 flex items-center gap-6 ${i % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                        <span className="text-[11px] font-black tracking-[4px] uppercase text-accent border border-accent/20 py-1.5 px-6 rounded-full">0{i+1}</span>
                        <div className="h-px flex-grow bg-primary/10" />
                        <span className="font-serif text-[10px] tracking-[6px] uppercase opacity-40">{step.tag}</span>
                      </div>
                      <h3 className="text-4xl md:text-6xl font-serif text-primary mb-8 leading-tight">{step.title}</h3>
                      <p className="text-xl md:text-2xl text-primary/50 leading-relaxed font-light italic max-w-xl">
                        {step.content}
                      </p>
                   </div>
                   <div className="w-full md:w-1/2">
                      <motion.div whileHover={{ scale: 1.05 }} className="aspect-[16/10] rounded-[60px] overflow-hidden shadow-2xl relative">
                         <Image src={step.image} alt={step.title} fill className="object-cover" />
                      </motion.div>
                   </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Serving & Tips Section (Phase 5) */}
      <section className="py-40 relative">
        <div className="absolute inset-0 opacity-[0.02]">
          <Image src="/product_malgova.png" alt="BG" fill className="object-cover" />
        </div>
        <div className="container mx-auto px-6 max-w-[85vw]">
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} className="p-16 rounded-[60px] glass border-accent/10">
              <span className="text-accent text-[10px] font-bold uppercase tracking-[8px] mb-8 block">Serving & Presentation</span>
              <h3 className="text-4xl font-serif text-primary mb-8 italic">Classic Elegance.</h3>
              <p className="text-primary/60 text-lg leading-relaxed font-light mb-8 italic">
                Mango milkshake can be served in tall glasses with a straw for a classic presentation. Garnish with a dollop of whipped cream, a drizzle of caramel, or chopped nuts (pistachios/almonds) for added texture. For a tropical twist, top with toasted coconut flakes or a slice of fresh mango.
              </p>
              <div className="flex gap-4">
                <Sparkles className="text-accent shrink-0" />
                <p className="text-sm opacity-50">"Get creative with your presentation to make it visually inviting."</p>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} className="p-16 rounded-[60px] premium-gradient text-white shadow-2xl">
              <span className="text-accent text-[10px] font-bold uppercase tracking-[8px] mb-8 block">Pro Tips for Success</span>
              <h3 className="text-4xl font-serif mb-8 italic">The Master's Touch.</h3>
              <p className="text-white/70 text-lg leading-relaxed font-light mb-8 italic">
                Choose mangoes that are slightly soft and have a sweet aroma. Adjust sweetness by adding more or less honey. Experiment with different milk alternatives and flavorings like saffron or cardamom to create a unique and personalized blend.
              </p>
              <div className="flex gap-4">
                <Lightbulb className="text-accent shrink-0" />
                <p className="text-sm text-white/40 italic">"Ripe and fragrant mangoes are essential for the best flavor."</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Signature Variations */}
      <section className="py-40 relative overflow-hidden bg-primary/95 text-white">
        <div className="absolute inset-0 z-0">
          <Image src="/hero_mangoes_premium_1772457123429.png" alt="BG" fill className="object-cover opacity-[0.04] grayscale scale-110" />
        </div>
        
        <div className="container mx-auto px-6 relative z-10 text-center max-w-[85vw]">
           <motion.span initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="text-accent text-[11px] font-bold uppercase tracking-[8px] mb-6 block">Personalized Lux</motion.span>
           <h2 className="text-6xl md:text-9xl font-serif mb-12 italic opacity-[0.08]">Endless Options.</h2>
           <p className="max-w-2xl mx-auto text-xl text-white/40 italic mb-24 font-light leading-relaxed">
             There are several variations to suit different dietary and taste preferences. From vegan options to protein-packed versions, there is a recipe for everyone.
           </p>

           <div className="grid md:grid-cols-3 gap-8">
              {variations.map((v, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -10, backgroundColor: "rgba(255,255,255,0.06)" }}
                  className="p-12 rounded-[50px] border border-white/5 bg-white/5 backdrop-blur-3xl text-left flex flex-col justify-between aspect-square transition-all duration-700 shadow-2xl"
                >
                  <div>
                    <span className="text-[10px] font-bold tracking-[4px] uppercase text-accent mb-6 block opacity-70">{v.badge}</span>
                    <h3 className="text-4xl font-serif mb-6 leading-tight">{v.type}</h3>
                    <p className="text-white/30 text-lg font-light italic leading-relaxed">{v.detail}</p>
                  </div>
                  <div className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center text-accent hover:bg-accent hover:text-primary transition-all">
                    <PlusIcon />
                  </div>
                </motion.div>
              ))}
           </div>
        </div>
      </section>

      {/* Conclusion & Related Posts (Phase 5) */}
      <section className="py-40 relative">
        <div className="container mx-auto px-6 max-w-[85vw]">
          <div className="max-w-3xl mx-auto text-center mb-40">
            <h2 className="text-5xl md:text-7xl font-serif text-primary mb-12 italic">In Conclusion.</h2>
            <p className="text-xl md:text-2xl text-primary/50 leading-relaxed font-light italic">
              "Mango milkshake is a delightful and refreshing beverage. By making it at home, you can savor the natural sweetness and richness of ripe mangoes in a nutritious treat. Indulge in this tropical delight with your family and friends."
            </p>
          </div>

          <div className="w-full h-px bg-primary/10 mb-20" />

          <div>
             <div className="flex justify-between items-end mb-16">
                <div>
                   <span className="text-accent text-[11px] font-bold uppercase tracking-[8px] mb-4 block">Expand Your Palette</span>
                   <h3 className="text-4xl md:text-6xl font-serif text-primary">Related <span className="italic font-light opacity-30">Discoveries.</span></h3>
                </div>
                <Link href="/" className="text-primary/40 hover:text-accent flex items-center gap-2 font-bold uppercase text-[10px] tracking-widest transition-colors mb-2">
                   View All <ArrowLeft className="rotate-180" size={14} />
                </Link>
             </div>

             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {relatedPosts.map((post, i) => (
                   <motion.div key={i} whileHover={{ y: -10 }} className="group">
                      <div className="aspect-square rounded-[40px] overflow-hidden relative mb-6">
                         <Image src={post.image} alt={post.title} fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
                         <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <span className="bg-white/90 backdrop-blur-md px-6 py-3 rounded-full text-primary font-bold text-xs flex items-center gap-2">
                               Explore <ExternalLink size={14} />
                            </span>
                         </div>
                      </div>
                      <h4 className="text-2xl font-serif text-primary group-hover:text-accent transition-colors">{post.title}</h4>
                   </motion.div>
                ))}
             </div>
          </div>
        </div>
      </section>

      {/* Global Newsletter Final Call */}
      <section className="pb-40 px-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="max-w-6xl mx-auto p-12 md:p-32 rounded-[100px] bg-accent text-primary text-center relative overflow-hidden shadow-3xl"
        >
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/20 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
          <h3 className="text-5xl md:text-8xl font-serif leading-none mb-12 tracking-tighter italic">
            Stay Relished.
          </h3>
          <p className="text-primary/60 text-xl font-light italic mb-16 max-w-xl mx-auto">
            Subscribe for seasonal recipes, harvest updates, and exclusive tropical finds.
          </p>
          <div className="flex flex-col md:flex-row gap-6 justify-center max-w-lg mx-auto">
             <input type="email" placeholder="Email address" className="bg-white/90 backdrop-blur-md px-8 py-5 rounded-full border-none outline-none text-primary placeholder:text-primary/30 w-full" />
             <button className="px-12 py-5 bg-primary text-white rounded-full font-bold shadow-xl hover:scale-105 transition-transform shrink-0">
                Join Today
             </button>
          </div>
        </motion.div>
      </section>

      <Footer />
    </main>
  );
};

const PlusIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19"></line>
    <line x1="5" y1="12" x2="19" y2="12"></line>
  </svg>
);

export default MangoMilkshake;
