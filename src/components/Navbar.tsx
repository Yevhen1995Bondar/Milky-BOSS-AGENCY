import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight, ChevronDown } from 'lucide-react';
import { MilkyBossLogo } from './MilkyBossLogo';
import { LanguageSwitcher } from './LanguageSwitcher';
import { useLanguage } from '../context/LanguageContext';

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { dict, language } = useLanguage();
  const location = useLocation();

  const serviceSubLinks = [
    {
      label: language === 'de' ? 'Alle Leistungen im Überblick' : 'All Services Overview',
      to: '/leistungen/',
      exact: true,
    },
    {
      label: language === 'de' ? 'Webdesign Köln & NRW (ab 500 €)' : 'Web Design Cologne & NRW (€500)',
      to: '/leistungen/webdesign-koeln/',
    },
    {
      label: language === 'de' ? 'Shopify Onlineshop (ab 950 €)' : 'Shopify Online Store (€950+)',
      to: '/leistungen/shopify-onlineshop/',
    },
    {
      label: language === 'de' ? 'Google & Meta Ads (750 €)' : 'Google & Meta Ads (€750)',
      to: '/leistungen/google-meta-ads-koeln/',
    },
    {
      label: language === 'de' ? 'Foto & Video vor Ort (350 €)' : 'On-Site Photo & Video (€350)',
      to: '/leistungen/foto-video-nrw/',
    },
    {
      label: language === 'de' ? 'Social Media Strategie (450 €)' : 'Social Media Strategy (€450)',
      to: '/leistungen/social-media-strategie-nrw/',
    },
  ];

  const navLinks = [
    { label: dict.nav.projects, to: '/projekte/' },
    { label: dict.nav.pricing, to: '/tarife/' },
    { label: dict.nav.about, to: '/ueber-uns/' },
    { label: dict.nav.faq, to: '/faq/' },
  ];

  const isServicesActive = location.pathname.startsWith('/leistungen');

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
    setMobileServicesOpen(false);
  }, [location.pathname]);

  // Close desktop dropdown on outside click or Escape
  useEffect(() => {
    if (!servicesDropdownOpen) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServicesDropdownOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setServicesDropdownOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [servicesDropdownOpen]);

  return (
    <header className="sticky top-0 z-50 w-full bg-[#090a0f]/95 border-b border-white/10 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Zone 1: Milky BOSS Agency Wordmark & Emblem */}
        <Link to="/" className="flex items-center shrink-0 group" aria-label="Milky BOSS Agency Home">
          <MilkyBossLogo size="md" className="group-hover:opacity-90 transition-opacity" />
        </Link>

        {/* Zone 2: Multi-page nav links */}
        <nav
          aria-label={language === 'de' ? 'Hauptnavigation' : 'Main navigation'}
          className="hidden lg:flex items-center gap-6 xl:gap-8 text-sm font-medium text-zinc-300"
        >
          {/* Services with hover + click dropdown */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setServicesDropdownOpen(true)}
            onMouseLeave={() => setServicesDropdownOpen(false)}
          >
            <div className="inline-flex items-center gap-1">
              <NavLink
                to="/leistungen/"
                className={`py-1 whitespace-nowrap shrink-0 transition-colors ${
                  isServicesActive
                    ? 'text-white underline underline-offset-8 decoration-[#f43f5e]'
                    : 'hover:text-white hover:underline underline-offset-8 decoration-[#f43f5e]'
                }`}
              >
                {dict.nav.services}
              </NavLink>
              <button
                type="button"
                aria-expanded={servicesDropdownOpen}
                aria-haspopup="menu"
                aria-label={
                  language === 'de' ? 'Leistungen-Untermenü öffnen' : 'Toggle services submenu'
                }
                onClick={() => setServicesDropdownOpen((prev) => !prev)}
                className="p-0.5 text-zinc-400 hover:text-white transition-colors cursor-pointer rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f43f5e]"
              >
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-150 ${
                    servicesDropdownOpen ? 'rotate-180 text-[#f43f5e]' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </div>

            {servicesDropdownOpen && (
              <div
                role="menu"
                className="absolute left-0 top-full pt-2 w-72 z-50"
              >
                <div className="rounded-xl border border-white/10 bg-[#0c0e15] p-2 shadow-2xl">
                  {serviceSubLinks.map((sub) => (
                    <NavLink
                      key={sub.to}
                      to={sub.to}
                      end={sub.exact}
                      role="menuitem"
                      onClick={() => setServicesDropdownOpen(false)}
                      className={({ isActive }) =>
                        `block px-3.5 py-2.5 rounded-lg text-xs font-medium transition-colors ${
                          sub.exact ? 'border-b border-white/10 mb-1 rounded-b-none' : ''
                        } ${
                          isActive
                            ? 'bg-[#c81e32]/15 text-white'
                            : 'text-zinc-300 hover:bg-white/5 hover:text-white'
                        }`
                      }
                    >
                      {sub.label}
                    </NavLink>
                  ))}
                </div>
              </div>
            )}
          </div>

          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `relative py-1 whitespace-nowrap shrink-0 transition-colors ${
                  isActive
                    ? 'text-white underline underline-offset-8 decoration-[#f43f5e]'
                    : 'hover:text-white hover:underline underline-offset-8 decoration-[#f43f5e]'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Language Switcher & Primary Action */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <LanguageSwitcher />

          <Link
            to="/kontakt/"
            className="inline-flex items-center gap-2 px-4.5 py-2.5 text-xs uppercase tracking-wider font-semibold text-white bg-[#c81e32] hover:bg-[#b01829] rounded-md transition-colors duration-200 shadow-sm whitespace-nowrap shrink-0"
          >
            <span>{dict.nav.cta_button}</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Tablet & Mobile Controls (Lang Switcher + Hamburger) */}
        <div className="flex lg:hidden items-center gap-2 shrink-0">
          <LanguageSwitcher />
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-zinc-300 hover:text-white rounded-md border border-white/10 cursor-pointer"
            aria-label={language === 'de' ? 'Navigation umschalten' : 'Toggle navigation'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Tablet & Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-white/10 bg-[#0c0e15] px-4 pt-3 pb-6 space-y-4">
          <div className="flex flex-col space-y-1.5">
            {/* Expandable Services group */}
            <div className="rounded-md">
              <div className="flex items-center justify-between gap-2">
                <NavLink
                  to="/leistungen/"
                  end
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex-1 text-sm font-medium px-2 py-2 rounded-md transition-colors ${
                      isServicesActive || isActive
                        ? 'text-white bg-white/5'
                        : 'text-zinc-300 hover:text-white hover:bg-white/5'
                    }`
                  }
                >
                  {dict.nav.services}
                </NavLink>
                <button
                  type="button"
                  onClick={() => setMobileServicesOpen((prev) => !prev)}
                  aria-expanded={mobileServicesOpen}
                  aria-label={
                    language === 'de' ? 'Leistungen ein- oder ausklappen' : 'Expand services'
                  }
                  className="p-2 text-zinc-400 hover:text-white rounded-md hover:bg-white/5 cursor-pointer"
                >
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      mobileServicesOpen ? 'rotate-180 text-[#f43f5e]' : ''
                    }`}
                  />
                </button>
              </div>
              {mobileServicesOpen && (
                <div className="mt-1 ml-3 pl-3 border-l border-white/10 flex flex-col space-y-1">
                  {serviceSubLinks.slice(1).map((sub) => (
                    <NavLink
                      key={sub.to}
                      to={sub.to}
                      onClick={() => setMobileMenuOpen(false)}
                      className={({ isActive }) =>
                        `text-xs py-2 px-2 rounded-md transition-colors ${
                          isActive
                            ? 'text-white bg-[#c81e32]/15 font-semibold'
                            : 'text-zinc-400 hover:text-white hover:bg-white/5'
                        }`
                      }
                    >
                      {sub.label}
                    </NavLink>
                  ))}
                </div>
              )}
            </div>

            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `text-sm font-medium px-2 py-2 rounded-md transition-colors ${
                    isActive
                      ? 'text-white bg-white/5'
                      : 'text-zinc-300 hover:text-white hover:bg-white/5'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          <div className="pt-2 space-y-2.5">
            <Link
              to="/kontakt/"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-[#c81e32] rounded-md hover:bg-[#b01829] transition-colors"
            >
              <span>{dict.nav.mobile_cta}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
