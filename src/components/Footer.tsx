import { ArrowUpRight, Instagram } from 'lucide-react';
import { NAV_LINKS, RESTAURANT_INFO } from '../config/restaurant';
import {
  buildGoogleMapsSearchUrl,
  buildPhoneHref,
  buildWhatsAppUrl,
} from '../utils/links';
import { BasilLogoMark } from './BotanicalMarks';

export function Footer() {
  const whatsappUrl = buildWhatsAppUrl();
  const phoneHref = buildPhoneHref();
  const mapsUrl = buildGoogleMapsSearchUrl();

  return (
    <footer className="bg-[#103729] text-[#F5F0E5]">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Coluna 1: Marca e proposta */}
          <div className="lg:col-span-4">
            <a
              href="#inicio"
              className="inline-flex items-center gap-2.5 text-[#F5F0E5] transition-opacity hover:opacity-85"
            >
              <BasilLogoMark className="h-7 w-7 text-[#E9A16B]" />
              <span className="font-serif text-xl font-semibold tracking-tight">
                {RESTAURANT_INFO.name}
              </span>
            </a>
            <p className="mt-4 max-w-[34ch] text-sm leading-relaxed text-[#F5F0E5]/76">
              Comida caseira com buffet em um ambiente acolhedor e acessível,
              pensado para transformar o almoço em um momento especial em
              Ipanema.
            </p>
          </div>

          {/* Coluna 2: Navegação */}
          <div className="lg:col-span-2">
            <h3 className="font-serif text-base font-medium text-[#F5F0E5]">
              Navegação
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F5F0E5]/76">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-[#F5F0E5]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#horarios"
                  className="transition-colors hover:text-[#F5F0E5]"
                >
                  Horários
                </a>
              </li>
              <li>
                <a
                  href="#instagram"
                  className="transition-colors hover:text-[#F5F0E5]"
                >
                  Instagram
                </a>
              </li>
            </ul>
          </div>

          {/* Coluna 3: Endereço e contato */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-base font-medium text-[#F5F0E5]">
              Endereço e Contato
            </h3>
            <address className="mt-4 space-y-3 text-sm leading-relaxed text-[#F5F0E5]/76 not-italic">
              <p>
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#F5F0E5]"
                >
                  {RESTAURANT_INFO.addressLine}
                  <br />
                  {RESTAURANT_INFO.neighborhood}, {RESTAURANT_INFO.city} —{' '}
                  {RESTAURANT_INFO.state}
                  <br />
                  CEP {RESTAURANT_INFO.postalCode}
                </a>
              </p>
              <p>
                <a
                  href={phoneHref}
                  className="tabular-nums transition-colors hover:text-[#E9A16B]"
                >
                  {RESTAURANT_INFO.phoneDisplay}
                </a>
              </p>
              <p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[#E9A16B] transition-colors hover:text-[#F5F0E5]"
                >
                  <span>Conversar pelo WhatsApp</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </p>
              {RESTAURANT_INFO.instagramUrl && (
                <p>
                  <a
                    href={RESTAURANT_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[#F5F0E5]/85 transition-colors hover:text-[#E9A16B]"
                  >
                    <Instagram className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{RESTAURANT_INFO.instagramHandle}</span>
                  </a>
                </p>
              )}
            </address>
          </div>

          {/* Coluna 4: Horários */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-base font-medium text-[#F5F0E5]">
              Horários
            </h3>
            <dl className="mt-4 space-y-2.5 text-sm text-[#F5F0E5]/76">
              <div>
                <dt className="font-medium text-[#F5F0E5]">Segunda a sexta</dt>
                <dd className="tabular-nums">11:30 às 14:30</dd>
              </div>
              <div>
                <dt className="font-medium text-[#F5F0E5]">Sábado e domingo</dt>
                <dd className="font-serif italic">Fechado</dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Assinatura final */}
        <div className="mt-14 border-t border-[#F5F0E5]/14 pt-7 text-center sm:flex sm:items-center sm:justify-between sm:text-left">
          <p className="text-xs text-[#F5F0E5]/72">
            {RESTAURANT_INFO.footerSignature}
          </p>
          <p className="mt-2 text-xs text-[#F5F0E5]/52 tabular-nums sm:mt-0">
            © {new Date().getFullYear()} {RESTAURANT_INFO.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
