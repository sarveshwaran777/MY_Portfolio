import { useState, type FormEvent } from 'react';
import { Check, Mail } from 'lucide-react';
import { EditorialReveal } from './EditorialMotion';

interface IdeaDiscussBannerProps {
  onStartInquiry: (emailValue: string) => void;
}

const RIBBON_ITEMS = [
  'UAV & MAVLink',
  'Digital Twin',
  'Full-Stack AI',
  'Embedded IoT',
  'Robotics',
  'Entrepreneurship',
];

function FourPointStar() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-5 w-5 shrink-0 text-[#790B13]"
      fill="currentColor"
    >
      <path d="M12 1 L14.8 9.2 L23 12 L14.8 14.8 L12 23 L9.2 14.8 L1 12 L9.2 9.2 Z" />
    </svg>
  );
}

export function IdeaDiscussBanner({ onStartInquiry }: IdeaDiscussBannerProps) {
  const [quickEmail, setQuickEmail] = useState('');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onStartInquiry(quickEmail.trim());
  };

  return (
    <section className="bg-[#FAF6EE] pt-4 pb-12 sm:pb-16">
      <div className="mx-auto max-w-[1160px] px-5 text-center sm:px-8">
        <EditorialReveal>
          <h2 className="font-display text-3xl font-bold leading-[1.12] tracking-tight text-[#171717] sm:text-5xl">
            Have An Awesome Project
            <br />
            Idea? <span className="text-[#790B13]">Let&apos;s Discuss</span>
          </h2>

          {/* Pill Input Bar matching Reference Image 4 */}
          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-8 flex max-w-xl items-center gap-2 rounded-full border border-[#171717]/15 bg-[#FCF9F4] p-1.5 shadow-[0_10px_30px_rgba(23,23,23,0.06)]"
          >
            <span
              aria-hidden="true"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#790B13]/15 text-[#790B13]"
            >
              <Mail className="h-5 w-5" />
            </span>
            <input
              type="email"
              value={quickEmail}
              onChange={(e) => setQuickEmail(e.target.value)}
              aria-label="Enter email address to start a project discussion"
              placeholder="Enter Email Address"
              className="min-w-0 flex-1 bg-transparent px-2 text-sm text-[#171717] placeholder:text-[#5A5D66] focus:outline-none sm:text-base"
            />
            <button
              type="submit"
              className="shrink-0 cursor-pointer rounded-full bg-[#790B13] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#171717]"
            >
              Let&apos;s Talk
            </button>
          </form>

          {/* Verified Checkmark Highlights */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-sm font-medium text-[#171717]">
            <span className="inline-flex items-center gap-1.5">
              <Check className="h-4 w-4 text-[#790B13]" />
              <span>B.E. EEE · V.S.B. Engineering College</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Check className="h-4 w-4 text-[#790B13]" />
              <span>Google Student Ambassador 2026</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Check className="h-4 w-4 text-[#790B13]" />
              <span>4 Open-Source &amp; Prototype Builds</span>
            </span>
          </div>
        </EditorialReveal>
      </div>

      {/* Signature Tilted Orange Marquee Ribbon matching Reference Image 5 */}
      <div
        aria-label="Core engineering domains"
        className="mt-14 overflow-hidden bg-[#790B13] py-4"
      >
        <div className="-rotate-1 overflow-hidden bg-white py-3.5 shadow-sm sm:-rotate-[1.2deg]">
          <div className="animate-marquee-ribbon flex w-max items-center">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex shrink-0 items-center gap-8 px-4">
                {RIBBON_ITEMS.map((item) => (
                  <div key={`${dup}-${item}`} className="flex items-center gap-8">
                    <span className="font-display text-2xl font-bold tracking-tight text-[#171717] sm:text-3xl">
                      {item}
                    </span>
                    <FourPointStar />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
