"use client";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Products from "@/components/Products";
import ComingSoon from "@/components/ComingSoon";
import PopularRecipe from "@/components/PopularRecipe";
import Recipes from "@/components/Recipes";
import Footer from "@/components/Footer";

export default function Home() {
  const heroImg = "hero_mangoes_premium_1772457123429.png"; 
  
  return (
    <main className="min-h-screen bg-background selection:bg-accent selection:text-white overflow-hidden bg-grain">
      <Navbar />
      <Hero heroImageUrl={`/${heroImg}`} />
      <div className="relative">
        <Products />
        <PopularRecipe />
        <ComingSoon />
        <Recipes />
      </div>
      <Footer />
    </main>
  );
}
