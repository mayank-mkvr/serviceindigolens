import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onStartBrief: () => void;
}

const NAV_LINKS = [
  { href: '#work', label: 'Work' },
  { href: '#packages', label: 'Packages' },
  { href: '#clients', label: 'Clients' },
  { href: '#process', label: 'Process' },
];

export function Navbar({ onStartBrief }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleMobileBrief = () => {
    setMobileOpen(false);
    onStartBrief();
  };

  return (
    <header className="sticky top-0 z-40 bg-white/92 backdrop-blur-md border-b border-[#E7E5E0]">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#top"
          className="font-serif text-xl font-bold tracking-tight text-[#111111] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8E3B53] rounded-sm"
        >
          IndigoLens Ads
        </a>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5C5C60]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="py-1 whitespace-nowrap shrink-0 hover:text-[#111111] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8E3B53] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action (desktop) + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onStartBrief}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#8E3B53] hover:bg-[#702B3F] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
          >
            Start a Brief
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#E7E5E0] text-[#111111] hover:bg-[#FDFBF7] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="md:hidden bg-white border-b border-[#E7E5E0] px-6 py-4 space-y-1"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block py-3 text-base font-medium text-[#1A1A1A] hover:text-[#8E3B53] border-b border-[#F2EFEA] last:border-b-0"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-3">
            <button
              type="button"
              onClick={handleMobileBrief}
              className="w-full py-3 px-5 text-sm font-semibold text-white bg-[#8E3B53] hover:bg-[#702B3F] rounded-lg transition-colors cursor-pointer"
            >
              Start a Brief
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
