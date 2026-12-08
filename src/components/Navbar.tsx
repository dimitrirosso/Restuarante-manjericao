import { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { NAV_LINKS, RESTAURANT_INFO } from '../config/restaurant';
import { buildWhatsAppUrl } from '../utils/links';
import { BasilLogoMark } from './BotanicalMarks';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const whatsappUrl = buildWhatsAppUrl();

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isMenuOpen]);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        isScrolled || isMenuOpen
          ? 'border-b border-[#164B38]/12 bg-[#F5F0E5]/95 backdrop-blur-md'
          : 'border-b border-[#164B38]/8 bg-[#F5F0E5]'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6 lg:h-[76px] lg:px-10">
        {/* Zona 1: Logotipo */}
        <a
          href="#inicio"
          onClick={() => setIsMenuOpen(false)}
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-[#164B38] transition-opacity duration-200 hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#164B38]"
        >
          <BasilLogoMark className="h-7 w-7 shrink-0 text-[#164B38]" />
          <span className="font-serif text-lg font-semibold tracking-tight sm:text-xl">
            {RESTAURANT_INFO.name}
          </span>
        </a>

        {/* Zona 2: Links de navegação (Desktop) */}
        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative shrink-0 whitespace-nowrap py-1 text-sm font-medium text-[#164B38]/85 transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-[#D97732] after:transition-all after:duration-200 hover:text-[#164B38] hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#164B38]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zona 3: Botão de destaque (Desktop) + Hamburguer (Mobile) */}
        <div className="flex shrink-0 items-center">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md bg-[#164B38] px-5 py-2.5 text-sm font-medium text-[#F5F0E5] transition-colors duration-200 hover:bg-[#103729] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D97732] md:inline-flex"
          >
            <span>Entre em contato</span>
            <ArrowUpRight className="h-4 w-4 text-[#F5F0E5]/80" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={isMenuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#164B38]/15 text-[#164B38] transition-colors duration-200 hover:bg-[#164B38]/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164B38] md:hidden"
          >
            {isMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Menu Mobile */}
      {isMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Navegação mobile"
          className="animate-menu-in border-t border-[#164B38]/12 bg-[#F5F0E5] px-6 pt-3 pb-6 md:hidden"
        >
          <ul className="flex flex-col divide-y divide-[#164B38]/10">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="flex min-h-[48px] items-center justify-between text-base font-medium text-[#164B38] transition-colors hover:text-[#D97732]"
                >
                  <span>{link.label}</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-5">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsMenuOpen(false)}
              className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-md bg-[#164B38] px-5 py-3 text-sm font-medium text-[#F5F0E5] transition-colors hover:bg-[#103729]"
            >
              <span>Entre em contato pelo WhatsApp</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
