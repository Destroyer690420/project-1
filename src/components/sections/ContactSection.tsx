"use client";

import { motion } from "framer-motion";
import { themeConfig } from "@/theme.config";
import { LinkedinLogo, FacebookLogo, InstagramLogo, Phone, EnvelopeSimple, MapPin } from "@phosphor-icons/react";

export function ContactSection() {
  return (
    <section className="relative w-full bg-[#1A1817] text-cream py-24 md:py-32 px-6 sm:px-12 md:px-16 overflow-hidden border-t border-cream/5" id="contact">
      <div className="max-w-[1200px] mx-auto relative z-10">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16 md:mb-24">
          <div className="w-[1px] h-16 bg-gradient-to-b from-champagne to-transparent mb-8" />
          <h2 className="text-4xl md:text-5xl lg:text-7xl font-editorial tracking-tight leading-[1.1] text-cream">
            Initiate <span className="text-champagne italic">Contact</span>
          </h2>
          <p className="mt-8 text-cream/50 max-w-lg font-medium leading-relaxed font-mono text-sm uppercase tracking-widest">
            Let's discuss how we can elevate your brand's operational excellence.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          
          {/* Left Column: Form */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
            className="flex flex-col"
          >
            <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex flex-col group">
                  <label className="text-xs font-mono uppercase tracking-[0.2em] text-cream/40 mb-2 group-focus-within:text-champagne transition-colors">Name</label>
                  <input 
                    type="text" 
                    placeholder="John Doe"
                    className="bg-transparent border-b border-cream/20 py-3 text-cream focus:outline-none focus:border-champagne transition-colors placeholder:text-cream/20 font-editorial text-xl"
                  />
                </div>
                <div className="flex flex-col group">
                  <label className="text-xs font-mono uppercase tracking-[0.2em] text-cream/40 mb-2 group-focus-within:text-champagne transition-colors">Email</label>
                  <input 
                    type="email" 
                    placeholder="john@company.com"
                    className="bg-transparent border-b border-cream/20 py-3 text-cream focus:outline-none focus:border-champagne transition-colors placeholder:text-cream/20 font-editorial text-xl"
                  />
                </div>
              </div>

              <div className="flex flex-col group mt-4">
                <label className="text-xs font-mono uppercase tracking-[0.2em] text-cream/40 mb-2 group-focus-within:text-champagne transition-colors">Subject</label>
                <input 
                  type="text" 
                  placeholder="How can I help you?"
                  className="bg-transparent border-b border-cream/20 py-3 text-cream focus:outline-none focus:border-champagne transition-colors placeholder:text-cream/20 font-editorial text-xl"
                />
              </div>

              <div className="flex flex-col group mt-4">
                <label className="text-xs font-mono uppercase tracking-[0.2em] text-cream/40 mb-2 group-focus-within:text-champagne transition-colors">Message</label>
                <textarea 
                  rows={4}
                  placeholder="Tell me about your project..."
                  className="bg-transparent border-b border-cream/20 py-3 text-cream focus:outline-none focus:border-champagne transition-colors placeholder:text-cream/20 font-editorial text-xl resize-none"
                />
              </div>

              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="mt-8 self-start px-12 py-4 bg-champagne text-midnight font-bold tracking-[0.2em] uppercase text-xs rounded-full hover:bg-white transition-colors duration-300 shadow-[0_0_30px_rgba(235,198,138,0.2)] hover:shadow-[0_0_40px_rgba(235,198,138,0.4)]"
              >
                Submit Inquiry
              </motion.button>
            </form>
          </motion.div>

          {/* Right Column: Contact Details */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1], delay: 0.2 }}
            className="flex flex-col justify-between"
          >
            <div>
              <h3 className="text-3xl md:text-5xl font-editorial text-cream mb-2">Vasul Chauhan</h3>
              <p className="text-champagne font-mono text-sm tracking-widest uppercase mb-12">
                Brand Manager — F&B <br/>
                <span className="text-cream/50 text-xs mt-1 block">Consultant - Complete Hospitality Solutions</span>
              </p>

              <div className="space-y-8">
                <div className="flex items-start gap-4 group">
                  <div className="w-10 h-10 rounded-full border border-cream/10 bg-cream/5 flex items-center justify-center group-hover:border-champagne group-hover:bg-champagne/10 transition-colors shrink-0">
                    <Phone className="w-4 h-4 text-champagne" weight="duotone" />
                  </div>
                  <div className="flex flex-col pt-1">
                    <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-cream/40 mb-1">Direct Line</span>
                    <a href="tel:+919810477537" className="text-lg font-editorial text-cream hover:text-champagne transition-colors">
                      +91 98104 77537
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 group">
                  <div className="w-10 h-10 rounded-full border border-cream/10 bg-cream/5 flex items-center justify-center group-hover:border-champagne group-hover:bg-champagne/10 transition-colors shrink-0">
                    <EnvelopeSimple className="w-4 h-4 text-champagne" weight="duotone" />
                  </div>
                  <div className="flex flex-col pt-1">
                    <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-cream/40 mb-1">Email Address</span>
                    <a href="mailto:vasul.chauhan@gmail.com" className="text-lg font-editorial text-cream hover:text-champagne transition-colors">
                      vasul.chauhan@gmail.com
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start gap-4 group">
                  <div className="w-10 h-10 rounded-full border border-cream/10 bg-cream/5 flex items-center justify-center group-hover:border-champagne group-hover:bg-champagne/10 transition-colors shrink-0">
                    <MapPin className="w-4 h-4 text-champagne" weight="duotone" />
                  </div>
                  <div className="flex flex-col pt-1">
                    <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-cream/40 mb-1">Location</span>
                    <span className="text-lg font-editorial text-cream">
                      Gurgaon, India
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-16 pt-12 border-t border-cream/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div className="flex gap-4">
                <a href="https://www.linkedin.com/in/vasul-chauhan-7221b327/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full border border-cream/20 flex items-center justify-center text-cream/70 hover:text-champagne hover:border-champagne hover:bg-champagne/5 transition-all duration-300">
                  <LinkedinLogo weight="fill" className="w-5 h-5" />
                </a>
                <a href="https://www.facebook.com/vasul" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full border border-cream/20 flex items-center justify-center text-cream/70 hover:text-champagne hover:border-champagne hover:bg-champagne/5 transition-all duration-300">
                  <FacebookLogo weight="fill" className="w-5 h-5" />
                </a>
                <a href="https://www.instagram.com/vasulchauhan/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full border border-cream/20 flex items-center justify-center text-cream/70 hover:text-champagne hover:border-champagne hover:bg-champagne/5 transition-all duration-300">
                  <InstagramLogo weight="fill" className="w-5 h-5" />
                </a>
                <a href="https://www.zomato.com/Vasul/reviews" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full border border-cream/20 flex items-center justify-center text-cream/70 hover:text-champagne hover:border-champagne hover:bg-champagne/5 transition-all duration-300 font-bold font-editorial text-lg italic">
                  Z
                </a>
              </div>
              <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-cream/30">
                © {new Date().getFullYear()} Vasul Chauhan. <br className="hidden sm:block"/> All rights reserved.
              </p>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}
