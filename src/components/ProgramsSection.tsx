import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, CheckCircle2, Clock, Users, X } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { PROGRAMS, ProgramItem } from '../data/schoolData';

interface ProgramsSectionProps {
  onEnquireProgram: (programName: string) => void;
}

export const ProgramsSection: React.FC<ProgramsSectionProps> = ({ onEnquireProgram }) => {
  const [activeProgram, setActiveProgram] = useState<ProgramItem | null>(null);

  return (
    <section id="programs" className="py-16 sm:py-20 bg-[#F7F9FF]">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
        <SectionHeading
          title="Our Pre-Primary Programs"
          subtitle="Structured early childhood stages designed for Playgroup, Nursery, LKG, and UKG learners"
        />

        {/* 2x2 Grid mirroring EuroKids .program_sec with tilted image hover + overlapping royal blue badge */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 mt-10">
          {PROGRAMS.map((program, idx) => {
            const tiltClass =
              idx % 2 === 0
                ? 'group-hover:scale-105 group-hover:rotate-1'
                : 'group-hover:scale-105 group-hover:-rotate-1';

            return (
              <motion.article
                key={program.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.45, delay: idx * 0.07, ease: [0.16, 1, 0.3, 1] }}
                className="group relative bg-white rounded-2xl border border-slate-200/85 p-5 sm:p-6 shadow-[0_8px_24px_rgba(41,62,143,0.06)] hover:shadow-[0_18px_36px_rgba(41,62,143,0.12)] transition-all duration-300"
              >
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                  {/* Left Photo + Signature Royal Blue Bottom-Left Ribbon */}
                  <div className="sm:col-span-5 relative pb-4 sm:pb-5">
                    <div className="aspect-[4/3] w-full rounded-xl overflow-hidden bg-[#E8EDFF]">
                      <img
                        src={program.image}
                        alt={program.alt}
                        referrerPolicy="no-referrer"
                        className={`w-full h-full object-cover transition-transform duration-300 ease-out ${tiltClass}`}
                      />
                    </div>

                    {/* Signature Overlapping Royal Blue Program Ribbon */}
                    <div className="absolute -bottom-1 -left-2 sm:-left-3 bg-[#293E8F] text-white px-4 py-2.5 rounded-xl rounded-bl-sm shadow-lg border-b-4 border-[#FCB921]">
                      <h3 className="text-[16px] font-bold leading-tight text-white">
                        {program.name}
                      </h3>
                      <p className="text-[12px] font-medium text-[#FCB921] tabular-nums mt-0.5">
                        {program.ageGroup}
                      </p>
                    </div>
                  </div>

                  {/* Right Content Column */}
                  <div className="sm:col-span-7 flex flex-col h-full justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-[12px] font-medium text-[#5A5D6C] tabular-nums mb-2">
                        <span>{program.duration}</span>
                        <span aria-hidden="true">·</span>
                        <span>{program.ratio}</span>
                      </div>

                      <h3 className="text-[20px] font-bold text-[#293E8F]">
                        {program.fullName}
                      </h3>

                      <p className="mt-2 text-[14px] leading-relaxed text-[#373435]">
                        {program.summary}
                      </p>

                      <ul className="mt-3.5 space-y-1.5">
                        {program.highlights.slice(0, 3).map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-[13px] text-[#373435]"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#ED2A4F] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setActiveProgram(program)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#293E8F] hover:bg-[#ED2A4F] text-white font-semibold text-[13px] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        View Curriculum
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>

                      <button
                        type="button"
                        onClick={() => onEnquireProgram(program.name)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#293E8F]/25 text-[#293E8F] hover:border-[#FCB921] hover:bg-[#FCB921] hover:text-[#181A20] font-semibold text-[13px] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        Enquire for {program.name}
                      </button>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Curriculum Detail Modal */}
      <AnimatePresence>
        {activeProgram && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="program-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#18245A]/60 backdrop-blur-sm"
            onClick={() => setActiveProgram(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl rounded-2xl bg-white overflow-hidden shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto"
            >
              <div className="relative h-52 sm:h-60 bg-[#293E8F]">
                <img
                  src={activeProgram.image}
                  alt={activeProgram.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#16235B]/90 via-[#16235B]/35 to-transparent" />
                <button
                  type="button"
                  onClick={() => setActiveProgram(null)}
                  aria-label="Close program details"
                  className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white text-[#293E8F] hover:bg-[#ED2A4F] hover:text-white flex items-center justify-center shadow-md transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
                <div className="absolute bottom-4 left-6 right-6 text-white">
                  <p className="text-[12px] font-semibold text-[#FCB921] tabular-nums">
                    Age Group: {activeProgram.ageGroup}
                  </p>
                  <h4 id="program-modal-title" className="text-[24px] font-bold">
                    {activeProgram.fullName}
                  </h4>
                </div>
              </div>

              <div className="p-6 sm:p-7">
                <div className="flex flex-wrap gap-4 pb-4 border-b border-slate-200 text-[13px] text-[#373435] tabular-nums">
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <Clock className="w-4 h-4 text-[#293E8F]" />
                    {activeProgram.duration}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <Users className="w-4 h-4 text-[#293E8F]" />
                    {activeProgram.ratio}
                  </span>
                </div>

                <p className="mt-4 text-[15px] leading-relaxed text-[#373435]">
                  {activeProgram.summary}
                </p>

                <div className="mt-6 grid sm:grid-cols-2 gap-6">
                  <div>
                    <h5 className="text-[14px] font-bold text-[#293E8F] mb-2.5">
                      Key Learning Outcomes
                    </h5>
                    <ul className="space-y-2">
                      {activeProgram.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-[14px] text-[#373435]">
                          <CheckCircle2 className="w-4 h-4 text-[#ED2A4F] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h5 className="text-[14px] font-bold text-[#293E8F] mb-2.5">
                      Daily Rhythm
                    </h5>
                    <ul className="space-y-2">
                      {activeProgram.dailyFocus.map((step, i) => (
                        <li key={step} className="flex items-start gap-2.5 text-[14px] text-[#373435]">
                          <span className="font-bold text-[#293E8F] tabular-nums">0{i + 1}.</span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-7 pt-5 border-t border-slate-200 flex flex-wrap justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveProgram(null)}
                    className="px-5 py-2.5 rounded-lg border border-slate-300 text-[#373435] hover:bg-slate-50 font-semibold text-[14px] cursor-pointer"
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const name = activeProgram.name;
                      setActiveProgram(null);
                      onEnquireProgram(name);
                    }}
                    className="px-6 py-2.5 rounded-lg bg-[#FCB921] hover:bg-[#ED2A4F] text-[#181A20] hover:text-white font-bold text-[14px] transition-colors cursor-pointer"
                  >
                    Apply for {activeProgram.name}
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
