"use client";

import { motion } from "framer-motion";
import { themeConfig } from "@/theme.config";
import { CheckCircle } from "@phosphor-icons/react";

const listVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3,
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, x: 20 },
  visible: { opacity: 1, x: 0, transition: themeConfig.animation.spring }
};

export function StrategicMindset() {
  const managementBullets = [
    "Utilizing extensive knowledge, experience and network bank for strategic inputs & execution at every step of the business as the think tank",
    "In depth knowledge & insight into food & beverage industry with a deep understanding of all critical processes",
    "Adept at food & beverage operations, management, traditional marketing, digital marketing & business development",
    "Diversified exposure to Fine Dining, Casual Dining, Night Clubs, QSRs, Hotels, Banquets, Catering, Events, Entrepreneurship",
    "Associated with premier food & beverage organizations for the past 19 years – successfully planning, developing and showcasing management initiatives - ensuring operational, administrative and financial objectives are consistently accomplished."
  ];

  return (
    <section className="relative w-full bg-cream text-midnight py-24 md:py-32 px-6 sm:px-12 md:px-16 overflow-hidden" id="about">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-start">
          
          {/* Left: Introduction */}
          <div className="relative">
            {/* Abstract Decorative Line */}
            <div className="absolute -left-4 md:-left-8 top-0 bottom-0 w-[2px] bg-champagne hidden sm:block" />
            
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1 }}
              className="text-4xl md:text-5xl lg:text-7xl font-editorial tracking-tight leading-[1.1] text-midnight mb-8"
            >
              Hello! I&apos;m <br />
              <span className="text-champagne italic">Vasul Chauhan</span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="prose prose-lg text-midnight/80 font-medium leading-relaxed"
            >
              <p className="mb-6">
                Talented F & B Professional reputed as a strategist and tactician with over 18 years of experience; accomplished in strategic advice and executing operational management strategies using best in class tools and processes.
              </p>
              <p className="mb-6">
                Skilled in undertaking organization-wide business challenges; utilizing management expertise to deliver effective solutions coupled with collaborative working style as well as a strong ability to excel independently.
              </p>
              <p>
                Reputed as an articulate leader with refined and engaging communication style augmented by aptitude to relate with professionals across all hierarchical levels in the organization, establish lasting business relationships, and secure strategic alliances.
              </p>
            </motion.div>
          </div>

          {/* Right: Management Expertise */}
          <motion.div 
            variants={listVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="pt-8 md:pt-0"
          >
            <motion.h3 
              variants={itemVariants}
              className="text-3xl md:text-4xl font-editorial tracking-tight text-midnight mb-10 pb-6 border-b border-midnight/10"
            >
              Food & Beverage <span className="text-champagne">Management</span>
            </motion.h3>

            <div className="flex flex-col gap-6">
              {managementBullets.map((bullet, idx) => (
                <motion.div 
                  key={idx} 
                  variants={itemVariants}
                  className="flex items-start gap-4 group"
                >
                  <div className="mt-1 flex-shrink-0 text-champagne">
                    <CheckCircle weight="fill" className="w-6 h-6 group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <p className="text-base font-medium text-midnight/80 leading-relaxed">
                    {bullet}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
