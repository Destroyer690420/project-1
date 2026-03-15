"use client";

import { motion } from "framer-motion";
import { themeConfig } from "@/theme.config";

const experiences = [
  {
    role: "Brand & Business Consultant",
    locations: [
      "7 Degrees Brauhaus, Golf Course Road, Gurgaon",
      "Master Koii's, Sushant Lok 1, Gurgaon",
      "Brewer Street, Sohna Road, Gurgaon"
    ],
    details: undefined
  },
  {
    role: "Operating Partner",
    company: "Feel Alive, Sector 29, Gurgaon",
    details: [
      "Instrumental in setting up critical processes & managing operations for an exclusive Bar & Restaurant for a niche expat market",
      "Created the project plan & campaign for re launch as a bar & restaurant for mass market & eventual sale of the brand"
    ]
  },
  {
    role: "Co Owner",
    company: "Biryani & Qorma Express, Snack Shack",
    details: [
      "Created successful QSR brands as an enterprenuer with commendable market penetrations",
      "Created expansion plans for the same with detailed investments vs returns for potential investors"
    ]
  },
  {
    role: "General Manager",
    company: "Smokeys BBQ & Grill – GK 2 & Cyber Hub, Gurgaon, Khan Market",
    details: [
      "Business development, marketing & PR strategy, operations, guest relations, learning & development, controls, strategic tie-ups & sponsorships, liaison",
      "Top line & bottom-line, budgeting, forecasting & maintaining profitability"
    ]
  },
  {
    role: "General Manager",
    company: "Smoke House Grill, Smoke House Deli (Vasant Kunj, Khan Market, Hauz Khas, Terminal -3, IGI Airport, Chandigarh), Smoke House Room, Smoke House BBQ, Shroom - Nightclub - Units of Dam Good Restaurants Pvt Ltd.",
    details: [
      "Business development, marketing & PR strategy, operations, guest relations, learning & development, controls, strategic tie-ups & sponsorships, liaison",
      "Top line & bottom-line, budgeting, forecasting & maintaining profitability"
    ]
  },
  {
    role: "Beverage Manager",
    company: "Mahima Hospitality Private Limited - Shalom, Laid Back Waters, Italic",
    details: [
      "Beverage head for 6 outlets under 3 brands in Delhi & Goa"
    ]
  },
  {
    role: "Beverage Manager",
    company: "Athena, Intercontinental Eros, Nehru Place, New Delhi",
    details: [
      "Gate management, guest relations, floor management & bar operations, handling membership program of high profile members",
      "Validated as bartender after learning over 1200 cocktail recipes",
      "Handled one of the busiest bar stations & achieved one of the highest individual beverage sales of over 2 lakhs in a day"
    ]
  },
  {
    role: "Business Development Manager",
    company: "Institute of Bar Operations & Management, New Delhi",
    details: [
      "Offered bar consultancy services to 15 bars all over India including the following services:",
      "Bar designing, menu designing, formulation of SOPs, assistance in recruitment of staff, training of F & B staff in all relevant aspects, periodical beverage sale analysis, promotional events calendar & successful implementation of the same"
    ]
  }
];

export function ExperienceTimeline() {
  return (
    <section className="relative w-full bg-midnight py-24 md:py-32 px-6 sm:px-12 md:px-16 overflow-hidden" id="experience">
      <div className="max-w-[1200px] mx-auto relative z-10">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-24 md:mb-32">
          <div className="w-[1px] h-16 bg-gradient-to-b from-champagne to-transparent mb-8" />
          <h2 className="text-4xl md:text-5xl lg:text-7xl font-editorial tracking-tight leading-[1.1] text-cream">
            Professional <span className="text-champagne italic">Experience</span>
          </h2>
        </div>

        {/* Timeline Container */}
        <div className="relative border-l border-cream/10 pl-8 md:pl-16 space-y-16 md:space-y-24">
          
          {experiences.map((exp, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="relative group pr-4 md:pr-0"
            >
              {/* Timeline dot */}
              <div className="absolute -left-8 md:-left-[4.05rem] w-3 h-3 rounded-full bg-midnight border-2 border-champagne top-8 -translate-x-1/2 group-hover:bg-champagne group-hover:scale-150 transition-all duration-300" />
              
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start opacity-70 group-hover:opacity-100 transition-opacity duration-500">
                
                {/* Left Column (Role & Company) */}
                <div className="lg:col-span-5 bg-cream/5 backdrop-blur-sm border border-cream/10 p-6 md:p-8 rounded-2xl md:rounded-3xl hover:bg-cream/10 transition-colors duration-500">
                  <h3 className="text-xl md:text-2xl font-bold tracking-wider text-champagne mb-4 uppercase text-center md:text-left leading-snug">
                    {exp.role}
                  </h3>
                  
                  {exp.locations ? (
                    <div className="space-y-3">
                       {exp.locations.map((loc, i) => (
                         <div key={i} className="flex items-start gap-3">
                            <span className="text-champagne/50 mt-1.5 text-[10px]">◆</span>
                            <span className="text-cream text-sm md:text-base leading-relaxed tracking-wide">
                              {loc}
                            </span>
                         </div>
                       ))}
                    </div>
                  ) : (
                    <p className="text-cream text-sm md:text-base leading-relaxed tracking-wide">
                      <span className="text-cream/50 mr-2">—</span>
                      {exp.company}
                    </p>
                  )}
                </div>

                {/* Right Column (Details) */}
                <div className="lg:col-span-7 bg-white/5 backdrop-blur-md border border-white/5 p-6 md:p-8 rounded-2xl md:rounded-3xl h-full">
                  {exp.details && exp.details.length > 0 ? (
                    <ul className="space-y-4">
                      {exp.details.map((detail, idx) => (
                        <li key={idx} className="flex items-start text-cream/70 text-sm md:text-base leading-relaxed">
                           <span className="text-champagne mr-4 mt-1.5 text-[10px] opacity-70">◆</span>
                           <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="flex h-full min-h-[100px] items-center text-cream/30 text-xs md:text-sm font-mono uppercase tracking-[0.2em] italic">
                      Consultancy portfolio
                    </div>
                  )}
                </div>

              </div>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}

