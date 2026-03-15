"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export function NavigationBar() {
  const navLinks = [
    { name: "SERVICES", href: "#services" },
    { name: "EXPERIENCE", href: "#experience" },
    { name: "PORTFOLIO", href: "#portfolio" }
  ];

  return (
    <motion.header 
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.1 }}
      className="absolute top-6 left-1/2 -translate-x-1/2 z-50 w-[95%] sm:w-[85%] max-w-[1000px]"
    >
      <nav 
        className="bg-[#2D2A28] shadow-xl rounded-[2rem] px-6 py-4 md:px-8 flex items-center justify-between"
      >
        {/* LOGO */}
        <Link href="/" className="group flex items-center">
          <span className="text-white font-black text-xl md:text-2xl tracking-tight transition-transform duration-300 group-hover:scale-105">
            VASUL<span className="text-champagne">.</span>
          </span>
        </Link>
        
        {/* CENTER LINKS */}
        <ul className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <li key={link.name}>
              <Link 
                href={link.href} 
                className="text-[11px] font-bold text-white/50 hover:text-white transition-colors duration-300 tracking-[0.15em]"
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>

        {/* CTA BUTTON */}
        <Link href="#contact">
          <button className="border border-white/20 text-white/90 hover:bg-white/10 transition-colors duration-300 rounded-full px-5 py-2 md:px-6 md:py-2.5 text-[10px] md:text-xs font-bold tracking-[0.2em] uppercase">
            Consult
          </button>
        </Link>
      </nav>
    </motion.header>
  );
}
