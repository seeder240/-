import { useState } from 'react';
import { Menu, X, PawPrint, Heart } from 'lucide-react';

interface HeaderProps {
  onOpenAdopt: () => void;
}

export function Header({ onOpenAdopt }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: '#catalog', label: 'Улюбленці' },
    { href: '#about', label: 'Про притулок' },
    { href: '#how-to-adopt', label: 'Як забрати' },
    { href: '#contact', label: 'Контакти' },
  ];

  const handleNavClick = () => setMobileMenuOpen(false);

  return (
    <header className="sticky top-0 z-40 bg-[#FBFCF8]/90 backdrop-blur-xl border-b border-[#E7EAE1]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-12 h-[72px] flex items-center justify-between gap-6">
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 text-[#253A2A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#376448] rounded-sm"
        >
          <span className="w-10 h-10 rounded-xl bg-[#376448] text-white flex items-center justify-center shadow-md shadow-[#376448]/15">
            <PawPrint className="w-5 h-5" />
          </span>
          <span>
            <span className="block font-serif text-[21px] sm:text-[23px] font-semibold leading-none tracking-tight">Теплий Дім</span>
            <span className="block mt-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#71806F]">Притулок · Київ</span>
          </span>
        </a>

        <nav
          aria-label="Головна навігація"
          className="hidden md:flex items-center gap-7 text-[14px] font-semibold text-[#586657]"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#376448] transition-colors duration-150 whitespace-nowrap py-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#376448] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenAdopt}
            className="hidden sm:inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] text-[14px] font-semibold text-white bg-[#376448] hover:bg-[#294E37] rounded-full shadow-md shadow-[#376448]/15 transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#376448]"
          >
            <Heart className="w-4 h-4" />
            Допомогти другу
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Закрити меню' : 'Відкрити меню'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl text-[#304B35] hover:bg-[#EAF0E5] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#376448]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#E7EAE1] bg-[#FBFCF8] px-5 py-4 space-y-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleNavClick}
              className="block px-3 py-3 rounded-xl text-[15px] font-semibold text-[#304B35] hover:bg-[#EAF0E5] transition-colors duration-150"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAdopt();
              }}
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 text-sm font-semibold text-white bg-[#376448] hover:bg-[#294E37] rounded-full transition-colors duration-150 cursor-pointer"
            >
              <Heart className="w-4 h-4" />
              Допомогти другу
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
