import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  HeartHandshake,
  PhoneCall,
  Play,
  ShieldCheck,
} from 'lucide-react';
import { SCHOOL_INFO } from '../data/schoolData';

const HERO_SLIDES = [
  {
    id: 'campus',
    image: './assets/aistudio/main_07ed3a4e.jpg',
    alt: 'Students and teachers gathered outside Little Star Pre-Primary School campus in Phursungi',
    kicker: 'Admissions Open 2026–27 · No Donation Policy',
    headline: 'Learning Today, Leading Tomorrow',
    subtext:
      'A joyful, safe, and value-rooted pre-primary school in Shreenath Sundarban, Phursungi, Pune for Playgroup, Nursery, LKG, and UKG.',
  },
  {
    id: 'graduation',
    image: './assets/aistudio/unnamed_63fe5253.jpg',
    alt: 'Little Star UKG graduates wearing caps and holding completion certificates on Open Day',
    kicker: 'Strong Primary School Readiness',
    headline: 'Confident Young Learners Ready for School',
    subtext:
      'Individualized attention, phonics mastery, and stage confidence celebrated every year at our Open Day and Graduation Ceremony.',
  },
  {
    id: 'culture',
    image: './assets/aistudio/unnamed__2__8c9728de.jpg',
    alt: 'Students performing a joyful Republic Day traditional dance on the Little Star stage',
    kicker: 'Cultural Values & Creative Expression',
    headline: 'Where Play Meets Tradition and Curiosity',
    subtext:
      'Dance, music, storytelling, festival celebrations, and heritage field trips across Pune help every child blossom naturally.',
  },
  {
    id: 'yoga',
    image: './assets/aistudio/unnamed_f8edbdb5.png',
    alt: 'Little Star students practicing morning meditation and yoga on International Yoga Day',
    kicker: 'Mindful Early Childhood Care',
    headline: 'Healthy Habits, Happy Minds Every Day',
    subtext:
      'Morning yoga, outdoor nature days, and sensory play nurture physical coordination alongside emotional warmth.',
  },
];

interface HeroSectionProps {
  selectedProgram: string;
  focusTrigger: number;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ selectedProgram, focusTrigger }) => {
  const [current, setCurrent] = useState(0);
  const nameInputRef = useRef<HTMLInputElement>(null);

  const [fullName, setFullName] = useState('');
  const [countryCode, setCountryCode] = useState('Ind (+91)');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [pincode, setPincode] = useState('412308');
  const [center, setCenter] = useState('Phursungi - Shreenath Sundarban');
  const [program, setProgram] = useState(selectedProgram || '');
  const [captchaAnswer, setCaptchaAnswer] = useState('');
  const [privacyAccepted, setPrivacyAccepted] = useState(true);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (selectedProgram) {
      setProgram(selectedProgram);
    }
  }, [selectedProgram]);

  useEffect(() => {
    if (focusTrigger > 0) {
      setSubmitted(false);
      window.setTimeout(() => {
        nameInputRef.current?.focus();
      }, 350);
    }
  }, [focusTrigger]);

  const activeSlide = HERO_SLIDES[current];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (fullName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    const digits = mobile.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 12) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!program) {
      setError('Please select a program (Playgroup, Nursery, LKG, or UKG).');
      return;
    }
    if (captchaAnswer.trim() !== '8') {
      setError('Please enter 8 for 8 + 0 = ?');
      return;
    }
    if (!privacyAccepted) {
      setError('Please accept the Privacy Policy checkbox.');
      return;
    }

    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setFullName('');
    setMobile('');
    setEmail('');
    setProgram('');
    setCaptchaAnswer('');
    setError('');
  };

  return (
    <section
      id="home"
      className="relative min-h-[650px] lg:min-h-[700px] pt-24 sm:pt-28 pb-12 flex items-center overflow-hidden bg-[#1D2D6E]"
    >
      {/* Full-Bleed Photographic Hero Carousel (Original Starting Look) */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeSlide.id}
          initial={{ opacity: 0.35, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0.35 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0"
        >
          <img
            src={activeSlide.image}
            alt={activeSlide.alt}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#131F52]/95 via-[#293E8F]/82 to-[#293E8F]/45"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#131F52]/90 via-transparent to-[#131F52]/40"
          />
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 w-full max-w-[1240px] mx-auto px-4 sm:px-6 py-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column: Classic Full-Bleed Hero Typography, Emblem & 3 Highlights */}
          <div className="lg:col-span-7 text-white">
            <div className="inline-flex items-center gap-3 mb-4 px-3.5 py-2 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20">
              <img
                src={SCHOOL_INFO.logo}
                alt="Little Star Emblem"
                referrerPolicy="no-referrer"
                className="w-9 h-9 rounded-full object-cover bg-white shrink-0"
              />
              <div className="text-left">
                <p className="text-[11px] font-bold text-[#FCB921] leading-tight">
                  {SCHOOL_INFO.trustName}
                </p>
                <p className="text-[12px] text-white/90 font-medium leading-tight mt-0.5">
                  {SCHOOL_INFO.shortAddress}
                </p>
              </div>
            </div>

            <motion.p
              key={`kicker-${activeSlide.id}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="text-[13px] sm:text-[14px] font-semibold tracking-wide text-[#FCB921] mb-2"
            >
              {activeSlide.kicker}
            </motion.p>

            <motion.h1
              key={`title-${activeSlide.id}`}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05 }}
              className="text-[clamp(2.1rem,4.1vw,3.4rem)] font-extrabold leading-[1.12] tracking-tight text-white text-balance"
            >
              {activeSlide.headline}
            </motion.h1>

            <motion.p
              key={`sub-${activeSlide.id}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="mt-4 text-[15px] sm:text-[16px] text-white/90 leading-relaxed max-w-2xl"
            >
              {activeSlide.subtext}
            </motion.p>

            {/* Primary Actions & Direct Contacts */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="#programs"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#FCB921] hover:bg-[#ED2A4F] text-[#181A20] hover:text-white font-bold text-[14px] shadow-lg transition-colors whitespace-nowrap shrink-0"
              >
                Explore Programs
              </a>

              <a
                href={`tel:+91${SCHOOL_INFO.principalPhoneRaw}`}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-lg bg-white/15 hover:bg-white text-white hover:text-[#293E8F] border border-white/30 font-semibold text-[13px] backdrop-blur-sm transition-colors whitespace-nowrap shrink-0 tabular-nums"
              >
                <PhoneCall className="w-4 h-4 text-[#FCB921]" />
                <span>Principal Radha Nimbalkar: {SCHOOL_INFO.principalPhoneRaw}</span>
              </a>

              <a
                href={`tel:+91${SCHOOL_INFO.coordinatorPhoneRaw}`}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-lg bg-white/15 hover:bg-white text-white hover:text-[#293E8F] border border-white/30 font-semibold text-[13px] backdrop-blur-sm transition-colors whitespace-nowrap shrink-0 tabular-nums"
              >
                <PhoneCall className="w-4 h-4 text-[#FCB921]" />
                <span>Ashleesha Mam: {SCHOOL_INFO.coordinatorPhoneRaw}</span>
              </a>
            </div>

            {/* 3 Classic Hero Highlights Strip */}
            <div className="mt-7 pt-5 border-t border-white/20 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center shrink-0">
                  <GraduationCap className="w-5 h-5 text-[#FCB921]" />
                </div>
                <div>
                  <p className="text-[14px] font-bold text-white leading-tight">Playgroup to UKG</p>
                  <p className="text-[12px] text-white/80 mt-0.5 tabular-nums">Ages 1.8 – 5.5 Years</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5 text-[#FCB921]" />
                </div>
                <div>
                  <p className="text-[14px] font-bold text-white leading-tight">No Donation Policy</p>
                  <p className="text-[12px] text-white/80 mt-0.5">Transparent Phursungi Fees</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center shrink-0">
                  <HeartHandshake className="w-5 h-5 text-[#FCB921]" />
                </div>
                <div>
                  <p className="text-[14px] font-bold text-white leading-tight">Caring Educators</p>
                  <p className="text-[12px] text-white/80 mt-0.5">Safe &amp; Value-Rich Campus</p>
                </div>
              </div>
            </div>

            {/* Carousel Controls */}
            <div className="mt-6 flex items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  setCurrent((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
                }
                aria-label="Previous hero slide"
                className="w-9 h-9 rounded-full bg-white/15 hover:bg-white text-white hover:text-[#293E8F] border border-white/30 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-2" role="tablist" aria-label="Hero slides">
                {HERO_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={current === idx}
                    aria-label={`Show slide ${idx + 1}: ${slide.headline}`}
                    onClick={() => setCurrent(idx)}
                    className={`w-3 h-3 rounded-full border border-white transition-all cursor-pointer ${
                      current === idx ? 'bg-white scale-110' : 'bg-[#293E8F] hover:bg-white/60'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() => setCurrent((prev) => (prev + 1) % HERO_SLIDES.length)}
                aria-label="Next hero slide"
                className="w-9 h-9 rounded-full bg-white/15 hover:bg-white text-white hover:text-[#293E8F] border border-white/30 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Column: ONLY Admission Enquiry Form on the entire page */}
          <div className="lg:col-span-5">
            <div className="rounded-xl bg-[#064EA3] text-white p-5 sm:p-6 shadow-[0_20px_50px_rgba(8,18,56,0.45)] border border-white/20 max-w-md lg:ml-auto">
              <div className="flex items-center justify-between gap-2 mb-4">
                <h2 className="text-[20px] font-bold tracking-tight text-white">
                  Admissions Open
                </h2>
                <span className="text-[12px] font-bold text-[#FCB921] tabular-nums">
                  2026–27
                </span>
              </div>

              {submitted ? (
                <div className="rounded-xl bg-white/10 border border-white/25 p-5 text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-[#FCB921] text-[#064EA3] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="text-[18px] font-bold text-white">
                    Thank You, {fullName}!
                  </h3>
                  <p className="text-[13px] text-white/90 leading-relaxed">
                    Your enquiry for <span className="font-bold text-[#FCB921]">{program}</span>{' '}
                    at {center} is received. Principal{' '}
                    <span className="font-semibold">Radha Nimbalkar</span> or{' '}
                    <span className="font-semibold">Ashleesha Mam</span> will contact you on{' '}
                    <span className="font-semibold tabular-nums">{mobile}</span>.
                  </p>
                  <div className="pt-2 flex flex-col gap-2">
                    <a
                      href={`tel:+91${SCHOOL_INFO.principalPhoneRaw}`}
                      className="w-full py-2.5 rounded-lg bg-[#FCB921] hover:bg-[#ED2A4F] text-[#181A20] hover:text-white font-bold text-[13px] transition-colors"
                    >
                      Call Principal: {SCHOOL_INFO.principalPhoneRaw}
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="w-full py-2 rounded-lg bg-white/15 hover:bg-white/25 text-white font-semibold text-[12px] cursor-pointer"
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-2.5">
                  {error && (
                    <div
                      role="alert"
                      className="rounded-md bg-[#ED2A4F] px-3 py-2 text-[12px] font-semibold text-white"
                    >
                      {error}
                    </div>
                  )}

                  <input
                    ref={nameInputRef}
                    type="text"
                    aria-label="Full Name"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Full Name*"
                    className="w-full h-10 px-3.5 rounded-md bg-white text-[#373435] placeholder:text-[#707585] text-[13px] font-medium focus:outline-none focus:ring-2 focus:ring-[#FCB921]"
                  />

                  <div className="grid grid-cols-12 gap-2">
                    <select
                      aria-label="Country Code"
                      value={countryCode}
                      onChange={(e) => setCountryCode(e.target.value)}
                      className="col-span-5 h-10 px-2.5 rounded-md bg-white text-[#373435] text-[13px] font-medium focus:outline-none focus:ring-2 focus:ring-[#FCB921]"
                    >
                      <option value="Ind (+91)">Ind (+91)</option>
                    </select>
                    <input
                      type="tel"
                      aria-label="Mobile Number"
                      required
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      placeholder="Mobile Number*"
                      className="col-span-7 h-10 px-3.5 rounded-md bg-white text-[#373435] placeholder:text-[#707585] text-[13px] font-medium tabular-nums focus:outline-none focus:ring-2 focus:ring-[#FCB921]"
                    />
                  </div>

                  <input
                    type="email"
                    aria-label="Email Address"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email*"
                    className="w-full h-10 px-3.5 rounded-md bg-white text-[#373435] placeholder:text-[#707585] text-[13px] font-medium focus:outline-none focus:ring-2 focus:ring-[#FCB921]"
                  />

                  <input
                    type="text"
                    aria-label="Pincode or Area"
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    placeholder="Search by Pincode* (412308)"
                    className="w-full h-10 px-3.5 rounded-md bg-white text-[#373435] placeholder:text-[#707585] text-[13px] font-medium tabular-nums focus:outline-none focus:ring-2 focus:ring-[#FCB921]"
                  />

                  <select
                    aria-label="Select Centre"
                    value={center}
                    onChange={(e) => setCenter(e.target.value)}
                    className="w-full h-10 px-3 rounded-md bg-white text-[#373435] text-[13px] font-medium focus:outline-none focus:ring-2 focus:ring-[#FCB921]"
                  >
                    <option value="Phursungi - Shreenath Sundarban">
                      Little Star · Phursungi (Lane No. 4)
                    </option>
                  </select>

                  <select
                    aria-label="Select a Program"
                    required
                    value={program}
                    onChange={(e) => setProgram(e.target.value)}
                    className="w-full h-10 px-3 rounded-md bg-white text-[#373435] text-[13px] font-medium focus:outline-none focus:ring-2 focus:ring-[#FCB921]"
                  >
                    <option value="">Select a Program*</option>
                    <option value="Playgroup">Playgroup (1.8 – 2.5 Years)</option>
                    <option value="Nursery">Nursery (2.5 – 3.5 Years)</option>
                    <option value="LKG">LKG – Lower Kindergarten (3.5 – 4.5 Years)</option>
                    <option value="UKG">UKG – Upper Kindergarten (4.5 – 5.5 Years)</option>
                  </select>

                  <div className="grid grid-cols-12 gap-2 items-center pt-1">
                    <span className="col-span-6 text-right pr-2 text-[15px] font-bold text-white tabular-nums">
                      8 + 0 = ?
                    </span>
                    <input
                      type="text"
                      aria-label="Captcha answer for 8 plus 0"
                      required
                      value={captchaAnswer}
                      onChange={(e) => setCaptchaAnswer(e.target.value)}
                      placeholder="Answer*"
                      className="col-span-6 h-10 px-3.5 rounded-md bg-white text-[#373435] placeholder:text-[#707585] text-[13px] font-medium tabular-nums focus:outline-none focus:ring-2 focus:ring-[#FCB921]"
                    />
                  </div>

                  <label className="flex items-center gap-2 pt-1 text-[11.5px] text-white/95 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={privacyAccepted}
                      onChange={(e) => setPrivacyAccepted(e.target.checked)}
                      className="w-4 h-4 rounded accent-[#FCB921] cursor-pointer"
                    />
                    <span>I have read and agree to the Privacy Policy.</span>
                  </label>

                  <div className="pt-2 flex justify-center">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-8 py-2.5 rounded-md bg-[#ED2A4F] hover:bg-[#FCB921] text-white hover:text-[#181A20] font-extrabold text-[14px] tracking-wide shadow-md transition-colors duration-200 cursor-pointer"
                    >
                      <span>SUBMIT</span>
                      <Play className="w-3.5 h-3.5 fill-current" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
