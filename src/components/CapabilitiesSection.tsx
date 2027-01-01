import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PORTFOLIO_ASSETS } from '../config/assets';
import { CornerNotchButton } from './CornerNotchButton';
import { EditorialReveal } from './EditorialMotion';

interface CapabilityCard {
  id: string;
  title: string;
  subtitle: string;
  slug: string;
  imageSrc: string;
  imageAlt: string;
  featured?: boolean;
}

const CAPABILITY_CARDS: CapabilityCard[] = [
  {
    id: 'aerospace-gcs',
    title: 'Aerospace & GCS',
    subtitle: 'Universal MAVLink GCS, Canvas PFD, GPS tracking & RAG AI Copilot.',
    slug: 'ground-control-ai-copilot',
    imageSrc: PORTFOLIO_ASSETS.projects.groundControlPreview.src,
    imageAlt: PORTFOLIO_ASSETS.projects.groundControlPreview.alt,
  },
  {
    id: 'digital-twin',
    title: 'Digital Twin & AI',
    subtitle: 'Physics-informed propulsion residuals, 3D F450 Twin & ML RUL.',
    slug: 'falconz-aero-twin',
    imageSrc: PORTFOLIO_ASSETS.projects.falconzDashboard.src,
    imageAlt: PORTFOLIO_ASSETS.projects.falconzDashboard.alt,
    featured: true,
  },
  {
    id: 'fullstack-mvp',
    title: 'Full-Stack & IoT',
    subtitle: 'Role-based web apps, FastAPI APIs, validation pipelines & ESP32.',
    slug: 'campuspass',
    imageSrc: PORTFOLIO_ASSETS.projects.campuspassUi.src,
    imageAlt: PORTFOLIO_ASSETS.projects.campuspassUi.alt,
  },
];

export function CapabilitiesSection() {
  const [activeId, setActiveId] = useState<string>('digital-twin');

  return (
    <section
      id="capabilities"
      className="relative mx-2 overflow-hidden rounded-[36px] bg-[#171717] px-5 py-14 text-white sm:mx-4 sm:rounded-[44px] sm:px-10 sm:py-16 lg:px-14"
    >
      {/* Subtle Ambient Dark Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-[380px] w-[380px] rounded-full bg-[#790B13]/18 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-[1260px]">
        {/* Header Row */}
        <EditorialReveal className="flex flex-col justify-between gap-5 border-b border-white/10 pb-8 lg:flex-row lg:items-end">
          <div>
            <h2 className="font-display text-3xl font-bold tracking-tight sm:text-5xl">
              My <span className="text-[#E06D76]">Capabilities</span>
            </h2>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-[#B5B7BF] sm:text-base">
            Hands-on engineering across autonomous UAV telemetry, physics-informed AI
            diagnostics, full-stack web products, and embedded hardware.
          </p>
        </EditorialReveal>

        {/* 3 Stacked-Layer Cards matching Reference */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {CAPABILITY_CARDS.map((card, idx) => {
            const isHighlighted = activeId === card.id;
            return (
              <EditorialReveal key={card.id} delay={0.05 * idx}>
                <Link
                  to={`/work/${card.slug}`}
                  onMouseEnter={() => setActiveId(card.id)}
                  className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-[30px] transition-all duration-300 ${
                    isHighlighted
                      ? 'bg-[#790B13] text-white shadow-[0_20px_50px_rgba(121,11,19,0.28)]'
                      : 'bg-[#262626] text-white hover:bg-[#2E2E2E]'
                  }`}
                >
                  {/* Card Top Title */}
                  <div
                    className={`border-b px-6 pt-6 pb-4 ${
                      isHighlighted ? 'border-white/20' : 'border-white/10'
                    }`}
                  >
                    <h3 className="font-display text-2xl font-bold tracking-tight">
                      {card.title}
                    </h3>
                    <p
                      className={`mt-1.5 text-sm leading-snug ${
                        isHighlighted ? 'text-white/90' : 'text-[#B5B7BF]'
                      }`}
                    >
                      {card.subtitle}
                    </p>
                  </div>

                  {/* Stacked Preview Deck + Rounded Image + Concave Corner Button */}
                  <div className="pt-5">
                    <div
                      aria-hidden="true"
                      className={`mx-8 h-3 rounded-t-2xl ${
                        isHighlighted ? 'bg-white/25' : 'bg-white/10'
                      }`}
                    />
                    <div
                      aria-hidden="true"
                      className={`mx-5 h-3 rounded-t-2xl ${
                        isHighlighted ? 'bg-white/40' : 'bg-white/18'
                      }`}
                    />
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[26px] bg-white">
                      <img
                        src={card.imageSrc}
                        alt={card.imageAlt}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                  </div>

                  <CornerNotchButton
                    notchColor="#171717"
                    buttonClassName={
                      isHighlighted
                        ? 'bg-[#790B13] text-white'
                        : 'bg-[#1F2735] text-white group-hover:bg-[#790B13]'
                    }
                    ariaLabel={`Inspect ${card.title} case study`}
                  />
                </Link>
              </EditorialReveal>
            );
          })}
        </div>

        {/* Interactive Focus Indicators */}
        <div className="mt-8 flex items-center justify-center gap-2">
          {CAPABILITY_CARDS.map((card) => {
            const active = activeId === card.id;
            return (
              <button
                key={card.id}
                type="button"
                aria-label={`Highlight ${card.title}`}
                onClick={() => setActiveId(card.id)}
                className={`h-2.5 cursor-pointer rounded-full transition-all ${
                  active ? 'w-9 bg-[#790B13]' : 'w-2.5 bg-white/25 hover:bg-white/50'
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
