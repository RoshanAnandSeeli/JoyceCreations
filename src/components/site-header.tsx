"use client";

import { useState } from 'react';
import { Menu, Sparkles, X } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { getWhatsAppUrl, navLinks, siteConfig } from '@/data/site';

const whatsappUrl = getWhatsAppUrl(siteConfig.contact.whatsappNumber);

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/60 bg-[rgba(251,246,241,0.82)] backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a href="#top" className="flex items-center gap-3 text-ink">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-[#f7e7dc] via-[#f0d3c1] to-[#d7aa84] shadow-soft">
            <Sparkles className="h-5 w-5 text-ink" />
          </span>
          <span>
            <span className="block font-display text-xl tracking-wide">Joyce Creations</span>
            <span className="block text-[11px] uppercase tracking-[0.28em] text-ink/55">Custom bridal pieces</span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a key={link.label} href={link.href} className="text-sm text-ink/75 transition hover:text-ink">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Button asChild variant="outline" size="sm">
            <a href={whatsappUrl} target="_blank" rel="noreferrer">
              Chat on WhatsApp
            </a>
          </Button>
        </div>

        <button
          type="button"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((current) => !current)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#ead7cb] bg-white/80 text-ink shadow-sm md:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <div id="mobile-navigation" className={`${menuOpen ? 'block' : 'hidden'} border-t border-white/60 bg-[rgba(251,246,241,0.96)] md:hidden`}>
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-3 px-4 py-4 sm:px-6 lg:px-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="rounded-2xl px-4 py-3 text-sm text-ink/80 transition hover:bg-white hover:text-ink"
            >
              {link.label}
            </a>
          ))}
          <Button asChild variant="outline" size="sm" className="w-full">
            <a href={whatsappUrl} target="_blank" rel="noreferrer" onClick={() => setMenuOpen(false)}>
              Chat on WhatsApp
            </a>
          </Button>
        </div>
      </div>
    </header>
  );
}

export { SiteHeader };