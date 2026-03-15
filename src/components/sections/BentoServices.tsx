"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { themeConfig } from "@/theme.config";
import { Plus, Minus } from "@phosphor-icons/react";

const services = [
  {
    id: "01",
    title: "Brand Management",
    items: [
      "Conceptualization",
      "Brand Strategy",
      "Product Standards",
      "Critical Campaigns",
      "Optimizing Brand Propagation",
      "Optimizing Performance",
      "Maintaining Standards",
      "Building Repeat Business"
    ]
  },
  {
    id: "02",
    title: "Brand Identity & Market Penetration",
    items: [
      "Creation of F&B Concepts in line with Demand, Trends, and Competition.",
      "Market analysis to formulate Brand, Business Development, Sales & Marketing, Communication, Product & Pricing Strategy.",
      "Business Plans, Project Reports, Capex, Opex recommendations. Viability Advice & Competition Analysis.",
      "Assistance in Creation of Thematic / Signature Food, Bar & Cocktail menus with innovative presentation, styling, and packaging.",
      "Pricing, costing & recipe sheets for menus.",
      "Creation of SOPs – bar & floor operations, service excellence, cashiering, purchase, controls, periodic reports, guest history & database management, MIS."
    ]
  },
  {
    id: "03",
    title: "Business Development + Sales & Marketing",
    items: [
      "Exposing / Listing the Brand on various industry relevant discovery platforms / agencies / websites / portals; to clients / critics / trendsetters / bloggers to generate momentum in print / social media for optimal brand outreach.",
      "Creation of Brand Campaigns for Marketing & Digital Media communication strategy.",
      "Introduction of Food / Beverage – events / specials / promotions / social media campaigns.",
      "Creation of Event & Promotion Concepts & Calendars - sourcing of artists – DJs, bands, live performers.",
      "Assistance in targeted database acquisition.",
      "Continuous review and analysis of brand performance and effective re-invention as required."
    ]
  },
  {
    id: "04",
    title: "Cost Controls & Vendor Management",
    items: [
      "Creation of an effective food & beverage costing format and tracking of all costs / expenses as per market norms.",
      "Par stocks, Inventory management, supervising the creation & analysis of all periodic reports.",
      "Creation of an effective MIS format and tracking of all costs / expenses as per market norms.",
      "Analysis of all the above reports. Strategic inputs in overall outlet cost controls and maximization of top line + bottom line.",
      "Vendor Negotiations & Annual Contracts.",
      "Integration of Recipe Management Softwares with Material Management Softwares for real-time Ordering vs Consumption Analysis.",
      "Networking & negotiations with liquor companies for annual marketing budgets & monthly sales budgets."
    ]
  },
  {
    id: "05",
    title: "Human Resources",
    items: [
      "Identifying staff with critical skill set & assistance in recruitment. Orientation & Training of staff.",
      "Assigning goals, monitoring performance & charting growth patterns of the department heads & core teams – internal & external.",
      "Department-wise audit of outlet to ensure adherence to brand & service standards / SOPs.",
      "Learning & Development, assistance in controlling attrition and retention of the right staff."
    ]
  },
  {
    id: "06",
    title: "Projects - Expansion",
    items: [
      "Assistance in Layouts with revenue per sq ft optimization – Front of the House + Back of the House Bar, Brewery, Kitchen, HVAC, Sound, Light, POS, equipment specifications.",
      "Assistance in BOQs, execution of project within expense budgets & timelines.",
      "Expansion advice, Business Plan, Budgeting & Forecasting Capex & Opex. Creation of franchise plan / manual."
    ]
  }
];

export function ServicesOfferedSection() {
  const [activeAccordion, setActiveAccordion] = useState<string | null>("01");

  return (
    <section className="relative w-full bg-cream text-midnight py-24 md:py-32 px-6 sm:px-12 md:px-16 overflow-hidden" id="services">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-start">
          
          <div className="lg:sticky lg:top-32 w-full lg:w-1/3">
            <h2 className="text-sm font-bold tracking-[0.2em] text-midnight/40 uppercase mb-4 flex items-center gap-4">
              <span className="w-8 h-[1px] bg-midnight/20" />
              Expertise
            </h2>
            <h3 className="text-4xl md:text-5xl lg:text-7xl font-editorial tracking-tight leading-[1.1] text-midnight">
              Services <br />
              <span className="text-champagne italic">Offered</span>
            </h3>
            <p className="mt-8 text-midnight/70 max-w-sm font-medium leading-relaxed">
              Comprehensive operational and strategic solutions designed to scale, stabilize, and elevate hospitality businesses to ultimate market dominance.
            </p>
          </div>

          <div className="w-full lg:w-2/3 flex flex-col pt-8 lg:pt-0">
            {services.map((service, index) => {
              const isActive = activeAccordion === service.id;
              
              return (
                <div 
                  key={service.id} 
                  className={`border-b border-midnight/10 group ${index === 0 ? 'border-t' : ''}`}
                >
                  <button
                    onClick={() => setActiveAccordion(isActive ? null : service.id)}
                    className="w-full flex items-center justify-between py-8 md:py-10 text-left cursor-pointer outline-none transition-colors duration-300 hover:text-champagne"
                  >
                    <div className="flex items-center gap-4 sm:gap-6 md:gap-10">
                      <span className="text-xs sm:text-sm font-mono font-bold text-midnight/20 px-2 group-hover:text-champagne transition-colors">
                        {service.id}
                      </span>
                      <h4 className={`text-xl sm:text-3xl md:text-4xl font-editorial tracking-tight transition-colors duration-300 pr-4 ${isActive ? 'text-champagne' : 'text-midnight'}`}>
                        {service.title}
                      </h4>
                    </div>
                    <div className="flex-shrink-0 ml-auto">
                      {isActive ? (
                        <Minus className="w-5 h-5 sm:w-6 sm:h-6 text-champagne" />
                      ) : (
                        <Plus className="w-5 h-5 sm:w-6 sm:h-6 text-midnight/40 group-hover:text-champagne transition-colors" />
                      )}
                    </div>
                  </button>
                  
                  <AnimatePresence>
                    {isActive && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.19, 1, 0.22, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pb-10 pl-16 sm:pl-20 md:pl-24 pr-4">
                          <ul className="flex flex-col gap-5">
                            {service.items.map((item, idx) => (
                              <li key={idx} className="flex items-start gap-4 text-sm sm:text-base md:text-lg text-midnight/70 leading-relaxed font-medium">
                                <div className="w-1.5 h-1.5 rounded-full bg-champagne mt-2.5 flex-shrink-0" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
