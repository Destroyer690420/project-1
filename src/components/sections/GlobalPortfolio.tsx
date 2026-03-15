"use client";

import { motion } from "framer-motion";
import { themeConfig } from "@/theme.config";
import { useEffect, useState } from "react";

// The brands extracted from the image
const brands = [
  { name: "Feel Alive", sub: "Cocktails • Craft Beer • Karaoke" },
  { name: "7 Brauhaus", sub: "House of Great Brews" },
  { name: "Snack Shack", sub: "" },
  { name: "Master Koii's", sub: "" },
  { name: "Cooper's", sub: "Grill & Bar" },
  { name: "Smokey Shroom", sub: "" },
  { name: "BBQ & Grill", sub: "S" },
  { name: "Brewer Street", sub: "Pub . Brewery . Diner" },
  { name: "Biryani & Qorma", sub: "Express" },
  { name: "Baromi", sub: "" },
  { name: "Unlimited", sub: "Lounge & Bar" },
  { name: "The Raj Palace", sub: "World's Leading Heritage Hotel" },
  { name: "Smoke House Deli", sub: "" },
  { name: "Smoke House Grill", sub: "" },
  { name: "Ninkasi", sub: "Cooper's Brew Pub" },
];

export function GlobalPortfolio() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="relative w-full bg-midnight py-24 md:py-32 overflow-hidden border-t border-cream/5" id="portfolio">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-12 md:px-16 mb-16 md:mb-24">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true, margin: "-100px" }}
           transition={{ duration: 0.8 }}
           className="flex flex-col items-center text-center"
        >
          <div className="inline-block px-6 py-2 border border-cream/20 rounded-full text-cream/70 text-xs font-bold tracking-[0.2em] uppercase mb-6 bg-cream/5">
            Legacy & Partnerships
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-7xl font-editorial tracking-tight leading-[1.1] text-cream">
            Clients & <span className="text-champagne italic">Success Stories</span>
          </h2>
        </motion.div>
      </div>

      {/* Infinite Scrolling Marquee */}
      {mounted && (
        <div className="relative w-full flex flex-col gap-6 md:gap-8 overflow-hidden pointer-events-none">
          {/* Top Marquee edge fade masks */}
          <div className="absolute inset-y-0 left-0 w-[10%] md:w-[20%] bg-gradient-to-r from-midnight to-transparent z-10" />
          <div className="absolute inset-y-0 right-0 w-[10%] md:w-[20%] bg-gradient-to-l from-midnight to-transparent z-10" />
          
          {/* Row 1 - Moves Left */}
          <div className="flex w-max">
            <motion.div 
              animate={{ x: [0, "-50%"] }}
              transition={{ repeat: Infinity, ease: "linear", duration: 40 }}
              className="flex gap-4 md:gap-6 pr-4 md:pr-6"
            >
              {[...brands, ...brands].slice(0, 15).map((brand, idx) => (
                <div 
                  key={`row1-${idx}`} 
                  className="flex flex-col justify-center items-center w-48 md:w-64 h-24 md:h-32 bg-cream/5 border border-cream/10 rounded-2xl md:rounded-3xl backdrop-blur-sm"
                >
                  <span className="font-editorial text-xl md:text-2xl text-cream text-center px-4 leading-tight">{brand.name}</span>
                  {brand.sub && <span className="font-mono text-[8px] md:text-[10px] text-champagne/70 tracking-widest uppercase mt-1 md:mt-2 text-center px-4">{brand.sub}</span>}
                </div>
              ))}
            </motion.div>
          </div>

          {/* Row 2 - Moves Right */}
          <div className="flex w-max justify-end -ml-[100%]">
             <motion.div 
               animate={{ x: ["-50%", 0] }}
               transition={{ repeat: Infinity, ease: "linear", duration: 45 }}
               className="flex gap-4 md:gap-6 pr-4 md:pr-6"
             >
               {[...brands, ...brands].slice(15, 30).map((brand, idx) => (
                 <div 
                   key={`row2-${idx}`} 
                   className="flex flex-col justify-center items-center w-48 md:w-64 h-24 md:h-32 bg-champagne/5 border border-champagne/10 rounded-2xl md:rounded-3xl backdrop-blur-sm"
                 >
                   <span className="font-editorial text-xl md:text-2xl text-champagne text-center px-4 leading-tight">{brand.name}</span>
                   {brand.sub && <span className="font-mono text-[8px] md:text-[10px] text-cream/50 tracking-widest uppercase mt-1 md:mt-2 text-center px-4">{brand.sub}</span>}
                 </div>
               ))}
             </motion.div>
          </div>
        </div>
      )}
    </section>
  );
}
