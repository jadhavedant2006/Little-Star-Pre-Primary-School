import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  BookOpen,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Heart,
  Instagram,
  ShieldCheck,
  Sparkles,
  Users,
  X,
  Youtube,
} from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import {
  CREATIVE_COLLAGE_PHOTOS,
  CollagePhoto,
  SCHOOL_INFO,
  WHY_PILLARS,
  WhyPillar,
} from '../data/schoolData';

const PillarIcon: React.FC<{ name: WhyPillar['iconName']; className?: string }> = ({
  name,
  className = 'w-8 h-8',
}) => {
  switch (name) {
    case 'heart':
      return <Heart className={className} />;
    case 'book':
      return <BookOpen className={className} />;
    case 'shield':
      return <ShieldCheck className={className} />;
    case 'sparkles':
      return <Sparkles className={className} />;
    case 'users':
      return <Users className={className} />;
  }
};

const ACTIVITY_NAMES = [
  'Open Day & Graduation Ceremony',
  'International Yoga Day & School Anniversary',
  'Republic Day Cultural Dance',
  'Savitribai Phule Jayanti',
  'Green Day & Nature Joy',
  'Pune Heritage Field Trips',
  'Shiv Jayanti Celebration',
  'Shri Ram Navami Celebration',
  'Shaniwar Wada Educational Excursion',
  'Flag Hoisting & Community Assembly',
];

export const AboutSection: React.FC = () => {
  const [expanded, setExpanded] = useState(false);
  const [selectedPillar, setSelectedPillar] = useState<WhyPillar | null>(null);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev + 1) % CREATIVE_COLLAGE_PHOTOS.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) =>
          prev === null
            ? null
            : (prev - 1 + CREATIVE_COLLAGE_PHOTOS.length) % CREATIVE_COLLAGE_PHOTOS.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIdx]);

  const activePhoto: CollagePhoto | null =
    lightboxIdx !== null && CREATIVE_COLLAGE_PHOTOS[lightboxIdx]
      ? CREATIVE_COLLAGE_PHOTOS[lightboxIdx]
      : null;

  return (
    <section id="about" className="py-16 sm:py-20 bg-white">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
        <SectionHeading
          title="Welcome to Little Star Pre-Primary School"
          subtitle="Nurturing curious minds and joyful hearts in Shreenath Sundarban, Phursungi, Pune"
        />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mx-auto text-center"
        >
          <p className="text-[16px] leading-[1.7] text-[#373435]">
            Operated by the{' '}
            <span className="font-semibold text-[#293E8F]">{SCHOOL_INFO.trustName}</span>, Little
            Star Pre-Primary School in Phursungi provides a warm, home-like foundation for children
            from ages 1.8 to 5.5 years. Every day blends play-way discovery, Montessori tools,
            creative arts, morning yoga, and strong cultural values.
          </p>

          <AnimatePresence>
            {expanded && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <p className="mt-4 text-[15px] leading-[1.7] text-[#5A5D6C]">
                  Led by Principal <span className="font-semibold text-[#293E8F]">Radha Nimbalkar</span>{' '}
                  and dedicated teachers including{' '}
                  <span className="font-semibold text-[#293E8F]">Ashleesha Mam</span>, our school
                  guides children from gentle settling in Playgroup to confident reading, arithmetic,
                  and stage presentation in UKG—with a strict No Donation policy and active parent
                  involvement.
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="mt-5 inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg border border-[#293E8F]/25 text-[#293E8F] hover:bg-[#293E8F] hover:text-white font-semibold text-[14px] transition-colors duration-200 cursor-pointer"
          >
            {expanded ? (
              <>
                Read Less <ChevronUp className="w-4 h-4" />
              </>
            ) : (
              <>
                Read More About Our School <ChevronDown className="w-4 h-4" />
              </>
            )}
          </button>
        </motion.div>

        {/* EuroKids-inspired 5-Pillar Interactive Grid (.best_sec) */}
        <div className="mt-14 pt-12 border-t border-slate-200/80">
          <div className="text-center mb-9">
            <h3 className="text-[22px] sm:text-[26px] font-bold text-[#293E8F] tracking-tight">
              Why Parents in Phursungi Choose Little Star
            </h3>
            <p className="mt-2 text-[14px] sm:text-[15px] text-[#5A5D6C]">
              Select any pillar below to learn how we care for and teach your child.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {WHY_PILLARS.map((pillar, index) => (
              <motion.button
                key={pillar.id}
                type="button"
                onClick={() => setSelectedPillar(pillar)}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="group text-center p-6 rounded-2xl bg-[#F7F9FF] hover:bg-white border border-slate-200/80 hover:border-[#293E8F]/35 hover:shadow-[0_14px_30px_rgba(41,62,143,0.1)] transition-all duration-200 cursor-pointer flex flex-col items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#293E8F]"
              >
                <div className="relative w-16 h-16 rounded-2xl bg-white border border-[#293E8F]/15 flex items-center justify-center mb-4 overflow-hidden">
                  <div className="transition-opacity duration-300 group-hover:opacity-0">
                    <PillarIcon name={pillar.iconName} className="w-7 h-7 text-[#293E8F]" />
                  </div>
                  <div className="absolute inset-0 bg-[#293E8F] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <PillarIcon name={pillar.iconName} className="w-7 h-7 text-[#FCB921]" />
                  </div>
                </div>

                <h4 className="text-[16px] font-bold text-[#293E8F] group-hover:text-[#ED2A4F] transition-colors">
                  {pillar.title}
                </h4>
                <p className="mt-2 text-[13px] leading-relaxed text-[#5A5D6C]">
                  {pillar.shortDesc}
                </p>
                <span className="mt-auto pt-4 text-[12px] font-semibold text-[#293E8F] group-hover:underline">
                  {pillar.metric}
                </span>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Pure Photos First (NO names overlaid on pictures), followed by Activity Names */}
        <div className="mt-16 pt-12 border-t border-slate-200/80">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-[13px] font-bold text-[#ED2A4F]">
                Campus &amp; Activities Showcase
              </p>
              <h3 className="mt-1 text-[24px] sm:text-[28px] font-bold text-[#293E8F] tracking-tight">
                Moments Around Little Star
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={SCHOOL_INFO.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#ED2A4F] hover:bg-[#293E8F] text-white font-semibold text-[13px] transition-colors whitespace-nowrap shrink-0"
              >
                <Youtube className="w-4 h-4" />
                <span>School YouTube Channel</span>
              </a>
              <a
                href={SCHOOL_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#293E8F]/25 text-[#293E8F] hover:bg-[#F7F9FF] font-semibold text-[13px] transition-colors whitespace-nowrap shrink-0"
              >
                <Instagram className="w-4 h-4" />
                <span>{SCHOOL_INFO.instagramHandle}</span>
              </a>
            </div>
          </div>

          {/* 1. Pure Photos First (Clean Mosaic without overlaid text) */}
          <div className="grid grid-cols-2 md:grid-cols-12 auto-rows-[190px] sm:auto-rows-[210px] gap-4">
            {CREATIVE_COLLAGE_PHOTOS.map((photo, index) => (
              <motion.button
                key={photo.id}
                type="button"
                onClick={() => setLightboxIdx(index)}
                aria-label={`View school photo ${index + 1}`}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.35, delay: Math.min(index * 0.03, 0.25) }}
                className={`group relative overflow-hidden rounded-2xl border border-slate-200 bg-[#E8EDFF] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#293E8F] ${
                  photo.spanClass || 'md:col-span-4'
                }`}
              >
                <img
                  src={photo.image}
                  alt={photo.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </motion.button>
            ))}
          </div>

          {/* 2. Only Activity Names Listed Cleanly After the Photos */}
          <div className="mt-8 rounded-2xl bg-[#F7F9FF] border border-slate-200/80 p-6 sm:p-7">
            <h4 className="text-[17px] font-bold text-[#293E8F] mb-4">
              Activities &amp; Celebrations at Little Star
            </h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2.5 text-[14px] font-medium text-[#373435]">
              {ACTIVITY_NAMES.map((activityName, idx) => (
                <li key={activityName} className="flex items-center gap-2.5">
                  <span className="text-[12px] font-bold text-[#ED2A4F] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}.
                  </span>
                  <span>{activityName}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Pillar Detail Modal */}
      <AnimatePresence>
        {selectedPillar && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="pillar-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#18245A]/55 backdrop-blur-sm"
            onClick={() => setSelectedPillar(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-2xl bg-[#F4F7FF] p-6 sm:p-8 border border-[#293E8F]/15 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedPillar(null)}
                aria-label="Close detail dialog"
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#293E8F] text-white hover:bg-[#ED2A4F] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="w-14 h-14 rounded-2xl bg-[#293E8F] text-[#FCB921] flex items-center justify-center mb-4">
                <PillarIcon name={selectedPillar.iconName} className="w-7 h-7" />
              </div>

              <p className="text-[12px] font-bold text-[#ED2A4F] tracking-wide">
                {selectedPillar.metric}
              </p>
              <h4 id="pillar-modal-title" className="mt-1 text-[22px] font-bold text-[#293E8F]">
                {selectedPillar.title}
              </h4>
              <p className="mt-3 text-[15px] leading-relaxed text-[#373435]">
                {selectedPillar.detailedDesc}
              </p>

              <div className="mt-6 flex justify-end">
                <a
                  href="#home"
                  onClick={() => setSelectedPillar(null)}
                  className="px-5 py-2.5 rounded-lg bg-[#FCB921] hover:bg-[#ED2A4F] text-[#181A20] hover:text-white font-bold text-[14px] transition-colors"
                >
                  Apply for Admission
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Clean Photo Lightbox */}
      <AnimatePresence>
        {activePhoto && lightboxIdx !== null && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Campus photo preview"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm"
            onClick={() => setLightboxIdx(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-[#141D4A] rounded-2xl overflow-hidden shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close photo preview"
                className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-white/95 text-[#293E8F] hover:bg-[#ED2A4F] hover:text-white flex items-center justify-center shadow-md cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative flex items-center justify-center max-h-[80vh]">
                <img
                  src={activePhoto.image}
                  alt={activePhoto.title}
                  referrerPolicy="no-referrer"
                  className="max-h-[80vh] w-auto object-contain"
                />

                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx(
                      (lightboxIdx - 1 + CREATIVE_COLLAGE_PHOTOS.length) %
                        CREATIVE_COLLAGE_PHOTOS.length
                    )
                  }
                  aria-label="Previous photo"
                  className="absolute left-3 w-10 h-10 rounded-full bg-white/90 text-[#293E8F] hover:bg-[#FCB921] flex items-center justify-center shadow-md cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx((lightboxIdx + 1) % CREATIVE_COLLAGE_PHOTOS.length)
                  }
                  aria-label="Next photo"
                  className="absolute right-3 w-10 h-10 rounded-full bg-white/90 text-[#293E8F] hover:bg-[#FCB921] flex items-center justify-center shadow-md cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
