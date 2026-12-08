import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUp, Minus, PhoneCall, Plus } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { ADMISSION_STEPS, FAQS, SCHOOL_INFO } from '../data/schoolData';

interface AdmissionSectionProps {
  onGoToEnquiry: () => void;
}

export const AdmissionSection: React.FC<AdmissionSectionProps> = ({ onGoToEnquiry }) => {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQS[0].id);

  return (
    <section id="admission" className="py-16 sm:py-20 bg-white">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
        <SectionHeading
          title="Preschool Admission 2026–27"
          subtitle="Simple, parent-friendly admissions in Phursungi with a strict No Donation policy"
        />

        {/* 4-Step Admission Process Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {ADMISSION_STEPS.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="rounded-2xl bg-[#F7F9FF] p-5 border border-slate-200/80 shadow-[0_6px_18px_rgba(41,62,143,0.05)]"
            >
              <span className="inline-block text-[22px] font-extrabold text-[#ED2A4F] tabular-nums">
                {item.step}.
              </span>
              <h3 className="mt-1.5 text-[16px] font-bold text-[#293E8F]">{item.title}</h3>
              <p className="mt-2 text-[13px] leading-relaxed text-[#5A5D6C]">{item.detail}</p>
            </motion.div>
          ))}
        </div>

        {/* Two-Column Split: Age Eligibility & Direct Admission Contacts + Parent FAQs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Age Criteria & Direct Contacts (No duplicate enquiry form) */}
          <div className="lg:col-span-5 rounded-2xl bg-[#F7F9FF] p-6 sm:p-8 border border-slate-200/90 shadow-[0_10px_28px_rgba(41,62,143,0.06)] space-y-6">
            <div>
              <h3 className="text-[22px] font-bold text-[#293E8F]">
                Age Criteria &amp; Fee Transparency
              </h3>
              <p className="mt-1.5 text-[14px] text-[#5A5D6C] leading-relaxed">
                Admissions are open with zero donation charges. Submit the enquiry form at the top
                of the page or call our team directly.
              </p>
            </div>

            <div className="rounded-xl bg-white border border-slate-200/80 divide-y divide-slate-100 text-[14px]">
              <div className="flex items-center justify-between px-4 py-3">
                <span className="font-bold text-[#293E8F]">Playgroup</span>
                <span className="text-[#373435] tabular-nums">1.8 – 2.5 Years</span>
              </div>
              <div className="flex items-center justify-between px-4 py-3">
                <span className="font-bold text-[#293E8F]">Nursery</span>
                <span className="text-[#373435] tabular-nums">2.5 – 3.5 Years</span>
              </div>
              <div className="flex items-center justify-between px-4 py-3">
                <span className="font-bold text-[#293E8F]">LKG (Lower KG)</span>
                <span className="text-[#373435] tabular-nums">3.5 – 4.5 Years</span>
              </div>
              <div className="flex items-center justify-between px-4 py-3">
                <span className="font-bold text-[#293E8F]">UKG (Upper KG)</span>
                <span className="text-[#373435] tabular-nums">4.5 – 5.5 Years</span>
              </div>
            </div>

            <div className="space-y-2.5 pt-1">
              <a
                href={`tel:+91${SCHOOL_INFO.principalPhoneRaw}`}
                className="flex items-center gap-2.5 text-[14px] font-semibold text-[#293E8F] hover:text-[#ED2A4F] tabular-nums transition-colors"
              >
                <PhoneCall className="w-4 h-4 text-[#ED2A4F] shrink-0" />
                <span>
                  {SCHOOL_INFO.principalPhoneDisplay} — {SCHOOL_INFO.principalName}
                </span>
              </a>
              <a
                href={`tel:+91${SCHOOL_INFO.coordinatorPhoneRaw}`}
                className="flex items-center gap-2.5 text-[14px] font-semibold text-[#293E8F] hover:text-[#ED2A4F] tabular-nums transition-colors"
              >
                <PhoneCall className="w-4 h-4 text-[#ED2A4F] shrink-0" />
                <span>
                  {SCHOOL_INFO.coordinatorPhoneDisplay} — {SCHOOL_INFO.coordinatorName}
                </span>
              </a>
            </div>

            <button
              type="button"
              onClick={onGoToEnquiry}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#FCB921] hover:bg-[#ED2A4F] text-[#181A20] hover:text-white font-bold text-[14px] shadow-md transition-colors cursor-pointer"
            >
              <ArrowUp className="w-4 h-4" />
              Go to Top Admission Enquiry Form
            </button>
          </div>

          {/* Right Column: Parent FAQs Accordion */}
          <div className="lg:col-span-7">
            <h3 className="text-[22px] font-bold text-[#293E8F] mb-4">
              Frequently Asked Questions
            </h3>
            <div className="space-y-3">
              {FAQS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="rounded-xl bg-[#F7F9FF] border border-slate-200/80 overflow-hidden transition-shadow hover:shadow-sm"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                      className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-[15px] sm:text-[16px] text-[#293E8F] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#293E8F]"
                    >
                      <span>{faq.question}</span>
                      <span className="w-7 h-7 rounded-full bg-white text-[#293E8F] flex items-center justify-center shrink-0">
                        {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="px-5 pb-4 text-[14px] leading-relaxed text-[#5A5D6C] border-t border-slate-200/60 pt-3 bg-white">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
