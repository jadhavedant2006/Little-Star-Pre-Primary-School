import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  Instagram,
  MapPin,
  Phone,
  Quote,
  Star,
  Youtube,
} from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { SCHOOL_INFO, TESTIMONIALS } from '../data/schoolData';

export const TestimonialsAndContact: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);

  const handlePrev = () => {
    setActiveIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    setActiveIdx((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const orderedIndices = [
    (activeIdx - 1 + TESTIMONIALS.length) % TESTIMONIALS.length,
    activeIdx,
    (activeIdx + 1) % TESTIMONIALS.length,
  ];

  return (
    <>
      {/* Parent Testimonials Section */}
      <section className="py-16 sm:py-20 bg-[#F7F9FF] overflow-hidden">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
          <SectionHeading
            title="What Phursungi Parents Say"
            subtitle="Stories from families whose children grew with Little Star Pre-Primary School"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center mt-10">
            {orderedIndices.map((idx, slot) => {
              const item = TESTIMONIALS[idx];
              const isCenter = slot === 1;

              return (
                <motion.div
                  key={`${item.id}-${slot}`}
                  initial={{ opacity: 0.6, scale: isCenter ? 0.96 : 0.9 }}
                  animate={{
                    opacity: isCenter ? 1 : 0.88,
                    scale: isCenter ? 1 : 0.92,
                  }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className={`relative p-1 ${isCenter ? 'z-10' : 'hidden md:block'}`}
                >
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 rounded-[28px] bg-[#E8EDFF] -rotate-6"
                  />
                  <div className="relative rounded-[28px] bg-[#354C9E] text-white p-6 sm:p-7 shadow-[0_14px_30px_rgba(41,62,143,0.18)]">
                    <div className="flex items-start justify-between gap-3 pb-4 border-b border-white/20">
                      <div>
                        <h3 className="text-[17px] font-bold text-white leading-snug">
                          {item.parentName}
                        </h3>
                        <p className="text-[12px] text-white/80 mt-0.5">{item.childProgram}</p>
                      </div>
                      <Quote className="w-6 h-6 text-[#FCB921] shrink-0" />
                    </div>

                    <p className="mt-4 text-[14px] leading-relaxed text-white/95 min-h-[108px]">
                      &ldquo;{item.quote}&rdquo;
                    </p>

                    <div className="mt-4 flex items-center gap-1" aria-label="5 out of 5 stars">
                      {Array.from({ length: item.rating }).map((_, starIdx) => (
                        <Star
                          key={starIdx}
                          className="w-4 h-4 text-[#FCB921] fill-[#FCB921]"
                        />
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div className="mt-10 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous parent testimonial"
              className="w-10 h-10 rounded-full border border-[#293E8F]/30 bg-white text-[#293E8F] hover:bg-[#293E8F] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2">
              {TESTIMONIALS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  aria-label={`View testimonial from ${item.parentName}`}
                  onClick={() => setActiveIdx(idx)}
                  className={`w-3 h-3 rounded-full border border-[#293E8F] transition-colors cursor-pointer ${
                    activeIdx === idx ? 'bg-[#293E8F]' : 'bg-white hover:bg-[#E8EDFF]'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next parent testimonial"
              className="w-10 h-10 rounded-full border border-[#293E8F]/30 bg-white text-[#293E8F] hover:bg-[#293E8F] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Contact Us & Campus Map Section */}
      <section id="contact" className="py-16 sm:py-20 bg-white">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
          <SectionHeading
            title="Contact Us &amp; Visit Our Campus"
            subtitle="Conveniently located at Lane No. 4, Shreenath Sundarban, Phursungi, Pune"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Details Column */}
            <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl bg-[#F7F9FF] p-6 sm:p-8 border border-slate-200/85 shadow-[0_10px_28px_rgba(41,62,143,0.06)]">
              <div className="space-y-5">
                <div>
                  <p className="text-[12px] font-bold text-[#ED2A4F] tracking-wide">
                    {SCHOOL_INFO.trustName}
                  </p>
                  <h3 className="text-[22px] font-bold text-[#293E8F] mt-1">
                    {SCHOOL_INFO.name}
                  </h3>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-white border border-[#293E8F]/15 text-[#293E8F] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[13px] font-bold text-[#293E8F]">School Address</p>
                    <p className="text-[14px] text-[#373435] leading-relaxed mt-0.5">
                      {SCHOOL_INFO.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-white border border-[#293E8F]/15 text-[#293E8F] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="space-y-1.5">
                    <p className="text-[13px] font-bold text-[#293E8F]">Direct Admissions Contacts</p>
                    <div>
                      <a
                        href={`tel:+91${SCHOOL_INFO.principalPhoneRaw}`}
                        className="block text-[14px] font-semibold text-[#373435] hover:text-[#ED2A4F] tabular-nums transition-colors"
                      >
                        {SCHOOL_INFO.principalPhoneDisplay} — {SCHOOL_INFO.principalName}
                      </a>
                      <a
                        href={`tel:+91${SCHOOL_INFO.coordinatorPhoneRaw}`}
                        className="block text-[14px] font-semibold text-[#373435] hover:text-[#ED2A4F] tabular-nums mt-1 transition-colors"
                      >
                        {SCHOOL_INFO.coordinatorPhoneDisplay} — {SCHOOL_INFO.coordinatorName}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-white border border-[#293E8F]/15 text-[#293E8F] flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[13px] font-bold text-[#293E8F]">Campus Hours</p>
                    <p className="text-[14px] text-[#373435] tabular-nums mt-0.5">
                      {SCHOOL_INFO.timings}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-white border border-[#293E8F]/15 text-[#293E8F] flex items-center justify-center shrink-0">
                    <Instagram className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-[13px] font-bold text-[#293E8F]">Instagram &amp; YouTube</p>
                    <a
                      href={SCHOOL_INFO.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-[14px] font-semibold text-[#354C9E] hover:text-[#ED2A4F] transition-colors"
                    >
                      Instagram: {SCHOOL_INFO.instagramHandle}
                    </a>
                    <a
                      href={SCHOOL_INFO.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#ED2A4F] hover:text-[#293E8F] transition-colors"
                    >
                      <Youtube className="w-4 h-4" />
                      <span>YouTube Channel: Little Star Preschool</span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-7 pt-5 border-t border-slate-200 flex flex-wrap gap-3">
                <a
                  href={SCHOOL_INFO.googleShareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#293E8F] hover:bg-[#ED2A4F] text-white font-bold text-[14px] transition-colors whitespace-nowrap shrink-0"
                >
                  Open in Google Maps
                  <ExternalLink className="w-4 h-4" />
                </a>

                <a
                  href={`tel:+91${SCHOOL_INFO.principalPhoneRaw}`}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#FCB921] hover:bg-[#ED2A4F] text-[#181A20] hover:text-white font-bold text-[14px] transition-colors whitespace-nowrap shrink-0"
                >
                  <Phone className="w-4 h-4" />
                  Call Principal
                </a>
              </div>
            </div>

            {/* Right Interactive Map Column */}
            <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-[#293E8F]/30 bg-white shadow-[0_10px_28px_rgba(41,62,143,0.08)] min-h-[340px] lg:min-h-[460px]">
              <iframe
                title="Little Star Pre-Primary School Phursungi Location Map"
                src="https://maps.google.com/maps?q=Little%20Star%20Pre-Primary%20School%20Shreenath%20Sundarban%20Phursungi%20Pune%20412308&t=&z=16&ie=UTF8&iwloc=&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[340px] lg:min-h-[460px] border-0"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
