import React from 'react';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  as?: 'h1' | 'h2' | 'h3';
  align?: 'center' | 'left';
  light?: boolean;
}

const StarMark: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 28 28"
    fill="none"
    className={`w-6 h-6 sm:w-7 sm:h-7 shrink-0 ${className}`}
  >
    <path
      d="M14 2.5L17.1 9.6L24.8 10.4L19 15.5L20.7 23.1L14 19.1L7.3 23.1L9 15.5L3.2 10.4L10.9 9.6L14 2.5Z"
      fill="#FCB921"
      stroke="#293E8F"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
  </svg>
);

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  title,
  subtitle,
  as = 'h2',
  align = 'center',
  light = false,
}) => {
  const Tag = as;
  const isCentered = align === 'center';

  return (
    <div className={isCentered ? 'text-center max-w-3xl mx-auto mb-10 sm:mb-12' : 'text-left mb-8'}>
      <div
        className={`flex items-center gap-3 sm:gap-4 ${
          isCentered ? 'justify-center' : 'justify-start'
        }`}
      >
        <StarMark />
        <Tag
          className={`font-bold tracking-tight text-balance text-[26px] sm:text-[32px] lg:text-[36px] leading-[1.2] ${
            light ? 'text-white' : 'text-[#293E8F]'
          }`}
        >
          {title}
        </Tag>
        <StarMark />
      </div>
      {subtitle && (
        <p
          className={`mt-3 text-[15px] sm:text-base leading-relaxed max-w-2xl ${
            isCentered ? 'mx-auto' : ''
          } ${light ? 'text-white/85' : 'text-[#5A5D6C]'}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};
