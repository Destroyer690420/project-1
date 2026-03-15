"use client";

import { motion } from "framer-motion";
import { themeConfig } from "@/theme.config";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1,
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: themeConfig.animation.spring }
};

export function WhyUsSection() {
  const lookingForAnswers = [
    "Should I invest in the F & B business? What is the right investment required?",
    "What is the right marketing campaign & budget for F & B ventures?",
    "Competition will always increase – how to reach & stay on top of the pyramid?",
    "How to manage price wars for your advantage?",
    "How to utilize social media & digital marketing?",
    "Are you achieving top line but no bottom line?",
    "How do you build repeat customers – how to exceed customer expectations?",
    "How to re Invent / turn around an F & B venture?"
  ];

  const futureTrends = [
    "Dining out, Nightlife, Bars & Delivery business will keep increasing with consumer decisions being influenced by digital media primarily along with traditional marketing.",
    "Influence of aggregators will only increase. Discounts / deals / offers will play a major role in acquisition of new consumers as well as building repeat business.",
    "Multiplicity of aggregators will only push the price & discount wars.",
    "Businesses will have to identify the right aggregators & use them as bait to acquire consumers by offering high vfm products.",
    "Businesses will have to be prominently & consistently visible on all discovery platforms for effective marketing & sales campaigns.",
    "There will be no replacement for quality products & great experiences to build repeat business."
  ];

  const whyVasul = [
    "In-depth knowledge of the structure / algorithms of discovery platforms as well as importance & reach of traditional marketing to use them effectively.",
    "Personal liaison with all discovery platforms to get the best free / paid campaigns / hacks of the systems available.",
    "A priority wise roll out of marketing & sales campaigns across all discovery platforms as per the budgets required / available.",
    "A balanced product / pricing / discount / offers policy suited to consumer requirement as well as business.",
    "Creating an engaging & cost effective event calendar to enhance consumer experience.",
    "Liaison with digital media influencers / portals to get enhanced visibility & reviews."
  ];

  return (
    <section className="relative w-full bg-midnight text-cream py-24 md:py-32 px-6 sm:px-12 md:px-16 overflow-hidden" id="why-us">
      {/* Background Graphic Effect to match image abstractly */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-champagne/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      
      <div className="max-w-[1400px] mx-auto relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <div className="inline-block px-6 py-2 border border-champagne/30 rounded-full text-champagne text-xs font-bold tracking-[0.2em] uppercase mb-6 bg-champagne/5">
            Food & Beverage Industry
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-7xl font-editorial tracking-tight leading-[1.1] text-cream">
            Why <span className="text-champagne italic">Us?</span>
          </h2>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16"
        >
          {/* Column 1: Looking for Answers & Future Trends */}
          <div className="flex flex-col gap-16 lg:col-span-2">
            
            <motion.div variants={itemVariants} className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-sm relative overflow-hidden group hover:border-champagne/30 transition-colors duration-500">
               <div className="absolute top-0 left-0 w-1 h-full bg-champagne scale-y-0 group-hover:scale-y-100 transition-transform duration-500 origin-top" />
               <h3 className="text-2xl font-editorial text-champagne mb-8 pb-4 border-b border-white/10">Looking for Answers?</h3>
               <ul className="flex flex-col gap-4">
                 {lookingForAnswers.map((item, idx) => (
                   <li key={idx} className="flex items-start gap-4 text-sm text-cream/80 leading-relaxed font-medium">
                     <span className="text-champagne mt-1.5 opacity-50 text-[10px]">•</span>
                     <span>{item}</span>
                   </li>
                 ))}
               </ul>
            </motion.div>

            <motion.div variants={itemVariants} className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-sm relative overflow-hidden group hover:border-champagne/30 transition-colors duration-500">
               <div className="absolute top-0 left-0 w-1 h-full bg-champagne scale-y-0 group-hover:scale-y-100 transition-transform duration-500 origin-top" />
               <h3 className="text-2xl font-editorial text-champagne mb-8 pb-4 border-b border-white/10">F&B Industry – Current & Future Trends</h3>
               <ul className="flex flex-col gap-4">
                 {futureTrends.map((item, idx) => (
                   <li key={idx} className="flex items-start gap-4 text-sm text-cream/80 leading-relaxed font-medium">
                     <span className="text-champagne mt-1.5 opacity-50 text-[10px]">•</span>
                     <span>{item}</span>
                   </li>
                 ))}
               </ul>
            </motion.div>

          </div>

          {/* Column 2: Why Vasul */}
          <motion.div variants={itemVariants} className="bg-champagne/10 border border-champagne/20 rounded-3xl p-8 backdrop-blur-md relative overflow-hidden h-fit lg:sticky lg:top-32">
             <div className="absolute top-0 right-0 w-32 h-32 bg-champagne/20 rounded-full blur-[40px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
             
             <h3 className="text-3xl font-editorial text-champagne mb-8 pb-4 border-b border-champagne/20 relative z-10">Why Vasul?</h3>
             <ul className="flex flex-col gap-6 relative z-10">
               {whyVasul.map((item, idx) => (
                 <li key={idx} className="flex items-start gap-4 text-sm text-cream/90 leading-relaxed font-medium">
                   <div className="w-1.5 h-1.5 rounded-full bg-champagne mt-2 flex-shrink-0 shadow-[0_0_8px_rgba(224,191,141,0.8)]" />
                   <span>{item}</span>
                 </li>
               ))}
             </ul>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
}
