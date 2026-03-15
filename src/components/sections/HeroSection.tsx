"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { MotionButton } from "@/components/ui/MotionButton";
import { themeConfig } from "@/theme.config";
import { LinkedinLogo, FacebookLogo, InstagramLogo } from "@phosphor-icons/react";

export function HeroSection() {
  return (
    <section className="relative w-full min-h-[100dvh] flex items-center justify-start overflow-hidden bg-midnight">
      {/* Background Cinematic Image */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-40 will-change-transform"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80')" }}
      >
        {/* Darkening Fade Gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-midnight via-midnight/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-midnight/20 via-transparent to-midnight" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 sm:px-12 md:px-16 pt-32 pb-24 flex flex-col items-start justify-center h-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...themeConfig.animation.spring, delay: 0.2 }}
          className="max-w-4xl w-full"
        >
          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ ...themeConfig.animation.spring, delay: 0.1 }}
            className="text-5xl sm:text-7xl md:text-8xl lg:text-[10rem] font-editorial text-cream font-bold leading-[0.85] tracking-tighter uppercase mb-6"
          >
            Vasul <br />
            <span className="text-champagne">Chauhan</span>
          </motion.h1>

          {/* Core Titles */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...themeConfig.animation.spring, delay: 0.3 }}
            className="flex flex-col sm:flex-row flex-wrap gap-2 sm:gap-4 mb-10 text-cream/70 tracking-widest uppercase text-xs sm:text-sm font-bold"
          >
            <span className="text-champagne/90">Brand Manager</span>
            <span className="hidden sm:inline-block text-cream/20">•</span>
            <span className="text-champagne/90">Food & Beverage Consultant</span>
            <span className="hidden sm:inline-block text-cream/20">•</span>
            <span className="text-champagne/90">Complete Hospitality Solutions</span>
          </motion.div>

          {/* Contact Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...themeConfig.animation.spring, delay: 0.5 }}
            className="flex flex-col sm:flex-row items-center gap-6 mb-16"
          >
            <Link href="#portfolio">
              <MotionButton variant="primary">
                View Portfolio
              </MotionButton>
            </Link>
            <Link href="#contact">
              <MotionButton variant="glass">
                Contact Strategy
              </MotionButton>
            </Link>
          </motion.div>

          {/* Contact Information & Socials extracted from original design */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...themeConfig.animation.spring, delay: 0.7 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 text-cream/80 text-sm border-t border-cream/10 pt-10 mt-12 w-full max-w-5xl"
          >
            <div className="flex flex-col gap-1">
              <span className="text-cream/40 uppercase tracking-widest text-[10px] font-bold">Mobile Number</span>
              <a href="tel:+919810477537" className="text-cream hover:text-champagne transition-colors font-medium text-base">
                +91 9810477537
              </a>
            </div>
            
            <div className="flex flex-col gap-1">
              <span className="text-cream/40 uppercase tracking-widest text-[10px] font-bold">Email</span>
              <a href="mailto:vasul.chauhan@gmail.com" className="text-cream hover:text-champagne transition-colors font-medium text-base">
                vasul.chauhan@gmail.com
              </a>
            </div>
            
            <div className="flex flex-col gap-1">
              <span className="text-cream/40 uppercase tracking-widest text-[10px] font-bold">Address</span>
              <span className="text-cream font-medium text-base">
                Gurgaon, India
              </span>
            </div>

            <div className="flex flex-col gap-2">
              <span className="text-cream/40 uppercase tracking-widest text-[10px] font-bold mb-1">Social Profiles</span>
              <div className="flex gap-4 items-center">
                <a href="https://www.linkedin.com/in/vasul-chauhan-7221b327/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="w-10 h-10 rounded-full border border-cream/20 flex items-center justify-center text-cream/70 hover:text-midnight hover:bg-champagne hover:border-champagne hover:-translate-y-1 transition-all duration-300">
                  <LinkedinLogo weight="fill" className="w-4 h-4" />
                </a>
                <a href="https://www.facebook.com/vasul" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="w-10 h-10 rounded-full border border-cream/20 flex items-center justify-center text-cream/70 hover:text-midnight hover:bg-champagne hover:border-champagne hover:-translate-y-1 transition-all duration-300">
                  <FacebookLogo weight="fill" className="w-4 h-4" />
                </a>
                <a href="https://www.instagram.com/vasulchauhan/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="w-10 h-10 rounded-full border border-cream/20 flex items-center justify-center text-cream/70 hover:text-midnight hover:bg-champagne hover:border-champagne hover:-translate-y-1 transition-all duration-300">
                  <InstagramLogo weight="fill" className="w-4 h-4" />
                </a>
                <a href="https://www.zomato.com/Vasul/reviews" target="_blank" rel="noopener noreferrer" aria-label="Zomato" className="w-10 h-10 rounded-full border border-cream/20 flex items-center justify-center text-cream/70 hover:text-white hover:bg-[#E23744] hover:border-[#E23744] hover:-translate-y-1 transition-all duration-300 group">
                  <span className="text-[9px] font-black tracking-wider transition-colors">ZOM</span>
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
        
        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-8 right-6 flex items-center gap-4 text-cream/50 uppercase tracking-widest text-[10px] font-bold"
        >
          <div className="h-[1px] w-8 bg-cream/30" />
          Scroll to explore
        </motion.div>
      </div>
    </section>
  );
}
