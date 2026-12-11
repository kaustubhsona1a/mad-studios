import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus, HelpCircle, MapPin } from 'lucide-react';
import { STUDIO_FAQS } from '../data/faq';

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(STUDIO_FAQS[0].id);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative w-full bg-[#3E1D23] text-[#F7F2EC] py-14 sm:py-22 border-b border-[#C5A06B]/20 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/[0.08] pb-5">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center space-x-2 text-[10px] sm:text-xs font-sans tracking-[0.2em] text-[#C5A06B] uppercase font-semibold">
              <HelpCircle size={13} />
              <span>ARCHITECTURE & INTERIOR DESIGN ADVISORY</span>
            </div>
            <h2
              id="faq-heading"
              className="font-serif-display text-2xl sm:text-4xl text-white uppercase tracking-tight"
            >
              Frequently Asked <span className="text-[#EBD2AC]">Questions</span>
            </h2>
          </div>

          <p className="font-sans text-xs sm:text-sm text-[#D8C7B5] max-w-md leading-relaxed font-light">
            Serving private residences, luxury interiors, and hospitality commissions across Bandra, Mumbai, Lonavala, Karjat, and Goa.
          </p>
        </div>

        {/* Clean Accordion List */}
        <div className="grid grid-cols-1 gap-3 sm:gap-4" itemScope itemType="https://schema.org/FAQPage">
          {STUDIO_FAQS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                itemScope
                itemProp="mainEntity"
                itemType="https://schema.org/Question"
                className={`liquid-glass-card rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? 'border-[#C5A06B]/60 shadow-[0_16px_40px_rgba(0,0,0,0.45)]'
                    : 'border-white/12 hover:border-[#C5A06B]/35'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  className="w-full text-left px-4 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 cursor-pointer"
                >
                  <div className="space-y-1.5 min-w-0">
                    <span className="inline-flex items-center space-x-1 text-[10px] font-sans uppercase tracking-wider text-[#C5A06B] font-semibold">
                      <MapPin size={10} />
                      <span>{item.regionTag}</span>
                    </span>
                    <h3
                      itemProp="name"
                      className="font-serif-display text-sm sm:text-base lg:text-lg text-white font-medium leading-snug"
                    >
                      {item.question}
                    </h3>
                  </div>

                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border transition-colors ${
                      isOpen
                        ? 'bg-[#C5A06B] text-[#140508] border-[#C5A06B]'
                        : 'bg-white/5 text-[#C5A06B] border-white/15'
                    }`}
                  >
                    {isOpen ? <Minus size={15} /> : <Plus size={15} />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                      itemScope
                      itemProp="acceptedAnswer"
                      itemType="https://schema.org/Answer"
                    >
                      <div className="px-4 sm:px-6 pb-5 pt-1 border-t border-white/[0.08]">
                        <p
                          itemProp="text"
                          className="font-sans text-xs sm:text-sm text-[#D8C7B5] leading-relaxed font-light"
                        >
                          {item.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
