import { useState, type FormEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowUp, ArrowUpRight, Github, Linkedin, Mail, Phone, Send } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { HERO_CONTENT } from '../data/portfolio';

export function Footer() {
  const [quickSubject, setQuickSubject] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

  const emailLink = SITE_CONFIG.socialLinks.find((l) => l.id === 'email');
  const phoneLink = SITE_CONFIG.socialLinks.find((l) => l.id === 'phone');
  const linkedinLink = SITE_CONFIG.socialLinks.find((l) => l.id === 'linkedin');
  const githubLink = SITE_CONFIG.socialLinks.find((l) => l.id === 'github');

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSectionLink = (sectionId: string) => {
    if (location.pathname === '/') {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    navigate(`/#${sectionId}`);
  };

  const handleQuickMail = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const baseHref = emailLink?.href || 'mailto:sarvesh729.07@gmail.com';
    const subject = quickSubject.trim() || 'Portfolio Inquiry';
    window.location.href = `${baseHref}?subject=${encodeURIComponent(subject)}`;
  };

  return (
    <footer className="rounded-t-[28px] bg-[#171717] pt-10 pb-7 text-white sm:rounded-t-[44px] sm:pt-14 sm:pb-8">
      <div className="mx-auto max-w-[1260px] px-4 sm:px-8">
        {/* Top Row matching Reference Image 5 ("Let's Connect there" + CTA Pill) */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6 sm:gap-5 sm:pb-8">
          <h2 className="font-display text-2xl font-bold tracking-tight sm:text-5xl">
            Let&apos;s Connect there
          </h2>
          <a
            href={emailLink?.href || '#contact'}
            className="inline-flex items-center gap-2 rounded-full bg-[#790B13] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#FAF6EE] hover:text-[#171717] sm:px-6 sm:py-3 sm:text-sm"
          >
            <span>Contact Me</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        {/* Middle 4-Column Grid matching Reference Image 6 */}
        <div className="grid grid-cols-2 gap-7 border-b border-white/10 py-8 sm:gap-10 sm:py-10 lg:grid-cols-12">
          {/* Brand Bio & Social Icons */}
          <div className="col-span-2 lg:col-span-4">
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#790B13] font-display text-lg font-extrabold text-white">
                S
              </span>
              <span className="font-display text-xl font-bold text-white">
                {SITE_CONFIG.owner.name}
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#B5B7BF]">
              {HERO_CONTENT.brandStatement}
            </p>

            <div className="mt-5 flex items-center gap-2.5">
              {emailLink?.href && (
                <a
                  href={emailLink.href}
                  aria-label="Email Sarveshwaran"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-all duration-200 hover:-translate-y-1 hover:bg-[#790B13] active:scale-95"
                >
                  <Mail className="h-4 w-4" />
                </a>
              )}
              {phoneLink?.href && (
                <a
                  href={phoneLink.href}
                  aria-label="Call Sarveshwaran"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-all duration-200 hover:-translate-y-1 hover:bg-[#790B13] active:scale-95"
                >
                  <Phone className="h-4 w-4" />
                </a>
              )}
              {linkedinLink?.href && (
                <a
                  href={linkedinLink.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn Profile"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-all duration-200 hover:-translate-y-1 hover:bg-[#790B13] active:scale-95"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
              )}
              {githubLink?.href && (
                <a
                  href={githubLink.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub Profile"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-all duration-200 hover:-translate-y-1 hover:bg-[#790B13] active:scale-95"
                >
                  <Github className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>

          {/* Navigation Column */}
          <div className="col-span-1 lg:col-span-2">
            <h3 className="text-sm font-semibold text-[#E06D76]">Navigation</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#D1D3DB]">
              <li>
                <button
                  type="button"
                  onClick={() => handleSectionLink('hero')}
                  className="cursor-pointer transition-colors hover:text-[#E06D76]"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleSectionLink('experience')}
                  className="cursor-pointer transition-colors hover:text-[#E06D76]"
                >
                  Milestones
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleSectionLink('skills')}
                  className="cursor-pointer transition-colors hover:text-[#E06D76]"
                >
                  Skills
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleSectionLink('about')}
                  className="cursor-pointer transition-colors hover:text-[#E06D76]"
                >
                  About Me
                </button>
              </li>
              <li>
                <Link
                  to="/work"
                  className="transition-colors hover:text-[#E06D76]"
                >
                  Project Archive
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="col-span-1 lg:col-span-3">
            <h3 className="text-sm font-semibold text-[#E06D76]">Contact</h3>
            <ul className="mt-4 space-y-2.5 text-xs text-[#D1D3DB] sm:text-sm">
              {phoneLink?.href && (
                <li>
                  <a
                    href={phoneLink.href}
                    className="transition-colors hover:text-[#E06D76]"
                  >
                    {phoneLink.handle}
                  </a>
                </li>
              )}
              {emailLink?.href && (
                <li>
                  <a
                    href={emailLink.href}
                    className="break-all transition-colors hover:text-[#E06D76] sm:break-normal"
                  >
                    {emailLink.handle}
                  </a>
                </li>
              )}
              {linkedinLink?.href && (
                <li>
                  <a
                    href={linkedinLink.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:text-[#E06D76]"
                  >
                    <span>LinkedIn Profile</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
              )}
              {githubLink?.href && (
                <li>
                  <a
                    href={githubLink.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:text-[#E06D76]"
                  >
                    <span>GitHub ({githubLink.handle})</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
              )}
            </ul>
          </div>

          {/* Quick Email Launcher matching Reference Image 6 right column */}
          <div className="col-span-2 lg:col-span-3">
            <h3 className="text-sm font-semibold text-[#E06D76]">
              Start a Quick Email
            </h3>
            <p className="mt-3 text-xs leading-relaxed text-[#B5B7BF]">
              Enter a quick topic to open a pre-filled email draft directly.
            </p>
            <form
              onSubmit={handleQuickMail}
              className="mt-4 flex items-center overflow-hidden rounded-xl bg-[#FAF6EE] p-1"
            >
              <input
                type="text"
                value={quickSubject}
                onChange={(e) => setQuickSubject(e.target.value)}
                aria-label="Quick email topic"
                placeholder="Project topic or idea"
                className="min-w-0 flex-1 bg-transparent px-3 py-2 text-sm text-[#171717] placeholder:text-[#5A5D66] focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Open email client"
                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-[#790B13] text-white transition-colors hover:bg-[#171717]"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-6 text-xs text-[#B5B7BF] sm:text-sm">
          <p>
            Copyright &copy; 2026{' '}
            <span className="font-semibold text-[#E06D76]">
              {SITE_CONFIG.owner.name}
            </span>
            . All Rights Reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex cursor-pointer items-center gap-1.5 font-medium text-white transition-colors hover:text-[#E06D76]"
          >
            <span>Back to top</span>
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
