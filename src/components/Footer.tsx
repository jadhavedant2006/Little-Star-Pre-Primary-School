import React from 'react';
import { Instagram, MapPin, Phone, Star, Youtube } from 'lucide-react';
import { SCHOOL_INFO } from '../data/schoolData';

interface FooterProps {
  onOpenEnquiry: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenEnquiry }) => {
  return (
    <>
      {/* EuroKids-style Desktop Right-Edge Sticky Enquire Button */}
      <div className="hidden lg:block fixed right-[-38px] top-1/2 -translate-y-1/2 z-40 rotate-90">
        <button
          type="button"
          onClick={onOpenEnquiry}
          className="px-6 py-2.5 rounded-b-lg bg-[#FCB921] hover:bg-[#ED2A4F] text-[#181A20] hover:text-white font-bold text-[13px] shadow-lg transition-colors cursor-pointer whitespace-nowrap"
        >
          Enquire Now
        </button>
      </div>

      <footer className="bg-[#293E8F] text-white pt-14 pb-8">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/20">
            {/* Column 1: Logo + School Identity + Parent Rating Card */}
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-3">
                <img
                  src={SCHOOL_INFO.logo}
                  alt="Little Star Pre-Primary School Emblem"
                  referrerPolicy="no-referrer"
                  className="w-14 h-14 rounded-full object-cover bg-white border-2 border-white/80 shrink-0"
                />
                <div>
                  <h3 className="text-[18px] font-bold text-white leading-snug">
                    {SCHOOL_INFO.name}
                  </h3>
                  <p className="text-[12px] text-[#FCB921] font-medium">
                    {SCHOOL_INFO.trustName}
                  </p>
                </div>
              </div>

              <p className="text-[14px] text-white/85 leading-relaxed max-w-md">
                {SCHOOL_INFO.tagline}. Dedicated early childhood education for Playgroup, Nursery,
                LKG, and UKG in Phursungi, Pune with a strict No Donation policy.
              </p>

              <div className="inline-flex items-center gap-3 px-4 py-2.5 rounded-lg bg-white text-[#181A20] shadow-md">
                <div className="flex items-center gap-0.5">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} className="w-4 h-4 text-[#FCB921] fill-[#FCB921]" />
                  ))}
                </div>
                <div className="text-[13px] font-bold tabular-nums">
                  4.9 / 5 <span className="font-medium text-[#5A5D6C]">Phursungi Parents</span>
                </div>
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div className="md:col-span-3 md:border-r md:border-white/20 md:pr-6">
              <h4 className="text-[17px] font-bold text-white mb-4">Quick Links</h4>
              <ul className="space-y-2.5 text-[14px]">
                <li>
                  <a href="#home" className="text-white/90 hover:text-[#FCB921] hover:underline">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#about" className="text-white/90 hover:text-[#FCB921] hover:underline">
                    About
                  </a>
                </li>
                <li>
                  <a
                    href="#admission"
                    className="text-white/90 hover:text-[#FCB921] hover:underline"
                  >
                    Preschool Admission
                  </a>
                </li>
                <li>
                  <a href="#programs" className="text-white/90 hover:text-[#FCB921] hover:underline">
                    Our Programs
                  </a>
                </li>
                <li>
                  <a href="#contact" className="text-white/90 hover:text-[#FCB921] hover:underline">
                    Contact Us
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 3: Programs, Staff Numbers & Social */}
            <div className="md:col-span-4 space-y-5">
              <div>
                <h4 className="text-[17px] font-bold text-white mb-3">Programs Offered</h4>
                <ul className="grid grid-cols-2 gap-2 text-[14px] text-white/90">
                  <li>
                    <a href="#programs" className="hover:text-[#FCB921] hover:underline">
                      Playgroup
                    </a>
                  </li>
                  <li>
                    <a href="#programs" className="hover:text-[#FCB921] hover:underline">
                      Nursery
                    </a>
                  </li>
                  <li>
                    <a href="#programs" className="hover:text-[#FCB921] hover:underline">
                      LKG (Lower KG)
                    </a>
                  </li>
                  <li>
                    <a href="#programs" className="hover:text-[#FCB921] hover:underline">
                      UKG (Upper KG)
                    </a>
                  </li>
                </ul>
              </div>

              <div className="space-y-2 text-[13px] text-white/85">
                <p className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#FCB921] shrink-0 mt-0.5" />
                  <span>{SCHOOL_INFO.address}</span>
                </p>
                <p className="flex items-center gap-2 tabular-nums">
                  <Phone className="w-4 h-4 text-[#FCB921] shrink-0" />
                  <a
                    href={`tel:+91${SCHOOL_INFO.principalPhoneRaw}`}
                    className="hover:text-[#FCB921]"
                  >
                    {SCHOOL_INFO.principalPhoneDisplay} · {SCHOOL_INFO.principalName}
                  </a>
                </p>
                <p className="flex items-center gap-2 tabular-nums">
                  <Phone className="w-4 h-4 text-[#FCB921] shrink-0" />
                  <a
                    href={`tel:+91${SCHOOL_INFO.coordinatorPhoneRaw}`}
                    className="hover:text-[#FCB921]"
                  >
                    {SCHOOL_INFO.coordinatorPhoneDisplay} · {SCHOOL_INFO.coordinatorName}
                  </a>
                </p>
              </div>

              {/* EuroKids-style White Square Social Buttons (Instagram, YouTube, Google Maps) */}
              <div className="flex items-center gap-3 pt-1">
                <a
                  href={SCHOOL_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit Little Star Pre-Primary School on Instagram"
                  className="w-10 h-10 rounded-lg bg-white text-[#ED2A4F] hover:bg-[#FCB921] hover:text-[#293E8F] flex items-center justify-center transition-colors"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href={SCHOOL_INFO.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Watch Little Star Pre-Primary School on YouTube"
                  className="w-10 h-10 rounded-lg bg-white text-[#ED2A4F] hover:bg-[#FCB921] hover:text-[#293E8F] flex items-center justify-center transition-colors"
                >
                  <Youtube className="w-5 h-5" />
                </a>
                <a
                  href={SCHOOL_INFO.googleShareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="View Little Star Pre-Primary School on Google Maps"
                  className="w-10 h-10 rounded-lg bg-white text-[#ED2A4F] hover:bg-[#FCB921] hover:text-[#293E8F] flex items-center justify-center transition-colors"
                >
                  <MapPin className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[13px] text-white/80 text-center sm:text-left">
            <p>
              &copy; {new Date().getFullYear()} {SCHOOL_INFO.name}, Phursungi, Pune. All rights
              reserved.
            </p>
            <p className="text-white/75">{SCHOOL_INFO.trustName}</p>
          </div>
        </div>
      </footer>
    </>
  );
};
