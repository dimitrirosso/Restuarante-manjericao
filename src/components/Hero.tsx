import { MapPin, MessageCircle, Star } from 'lucide-react';
import { RESTAURANT_PHOTOS } from '../assets/photos';
import { RESTAURANT_INFO } from '../config/restaurant';
import { buildGoogleMapsSearchUrl, buildWhatsAppUrl } from '../utils/links';
import { BasilLogoMark } from './BotanicalMarks';
import { PhotoFrame } from './PhotoFrame';

export function Hero() {
  const whatsappUrl = buildWhatsAppUrl();
  const mapsUrl = buildGoogleMapsSearchUrl();

  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-[#F5F0E5] pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        {/* Composição editorial assimétrica */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Coluna de texto */}
          <div className="animate-fade-up flex flex-col justify-between py-2 lg:col-span-6 lg:py-4">
            <div>
              {/* Selo visual editorial (sem cápsula/pill genérica) */}
              <div className="flex items-center gap-3 text-sm text-[#164B38]">
                <span className="inline-flex items-center gap-2 font-medium">
                  <BasilLogoMark className="h-4 w-4 text-[#D97732]" />
                  <span>{RESTAURANT_INFO.tagline}</span>
                </span>
                <span
                  aria-hidden="true"
                  className="h-px w-8 bg-[#164B38]/30"
                />
                <span className="text-[#5C544B]">
                  {RESTAURANT_INFO.name}
                </span>
              </div>

              {/* Título principal */}
              <h1 className="mt-7 font-serif text-[2.45rem] leading-[1.09] font-medium tracking-[-0.015em] text-[#103729] sm:text-5xl lg:text-[3.55rem]">
                Comida de verdade, feita para você{' '}
                <em className="font-normal text-[#164B38] italic">
                  se sentir em casa.
                </em>
              </h1>

              {/* Subtítulo */}
              <p className="mt-6 max-w-[46ch] text-base leading-relaxed text-[#302B25]/88 sm:text-lg sm:leading-[1.68]">
                Uma experiência de gastronomia caseira na Zona Sul de Porto
                Alegre, com sabores especiais e um ambiente acolhedor.
              </p>

              {/* Ações principais */}
              <div className="mt-9 flex flex-wrap items-center gap-3.5 sm:gap-4">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2.5 whitespace-nowrap rounded-md bg-[#164B38] px-7 py-3 text-sm font-medium text-[#F5F0E5] transition-colors duration-200 hover:bg-[#103729] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D97732]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Fale conosco</span>
                </a>

                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md border border-[#164B38]/30 bg-transparent px-6 py-3 text-sm font-medium text-[#164B38] transition-colors duration-200 hover:border-[#164B38] hover:bg-[#164B38]/6 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#164B38]"
                >
                  <MapPin className="h-4 w-4 text-[#D97732]" aria-hidden="true" />
                  <span>Como chegar</span>
                </a>
              </div>
            </div>

            {/* Nota de endereço discreta no pé da coluna */}
            <p className="mt-10 border-t border-[#164B38]/12 pt-5 text-xs leading-relaxed text-[#5C544B] lg:mt-14">
              {RESTAURANT_INFO.addressLine} — {RESTAURANT_INFO.neighborhood},{' '}
              {RESTAURANT_INFO.city} · Buffet de segunda a sexta-feira
            </p>
          </div>

          {/* Coluna de fotografia principal */}
          <div className="animate-fade-up animate-delay-100 flex flex-col lg:col-span-6">
            <PhotoFrame
              slot={RESTAURANT_PHOTOS.heroPrincipal}
              aspectClass="aspect-[4/4] sm:aspect-[5/4] lg:aspect-auto lg:min-h-[490px] lg:flex-1"
              priority
              className="h-full"
            />
          </div>
        </div>

        {/* Faixa de informações essenciais em linha completa abaixo do split */}
        <div className="animate-fade-up animate-delay-200 mt-12 grid grid-cols-1 divide-y divide-[#164B38]/14 border-y border-[#164B38]/14 sm:grid-cols-3 sm:divide-x sm:divide-y-0 lg:mt-14">
          {/* Avaliação Google */}
          <div className="flex flex-col justify-center py-5 sm:pr-6">
            <div className="flex items-center gap-2.5">
              <span className="font-serif text-2xl font-medium text-[#103729] tabular-nums">
                {RESTAURANT_INFO.ratingScore}/{RESTAURANT_INFO.ratingMax}
              </span>
              <div
                className="flex items-center gap-0.5 text-[#D97732]"
                aria-label="Avaliação 4,7 de 5 estrelas no Google"
              >
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-3.5 w-3.5 fill-current"
                    aria-hidden="true"
                  />
                ))}
              </div>
            </div>
            <p className="mt-1 text-xs text-[#5C544B] tabular-nums">
              {RESTAURANT_INFO.ratingCount} avaliações no Google
            </p>
          </div>

          {/* Faixa de preço */}
          <div className="flex flex-col justify-center py-5 sm:px-8">
            <span className="font-serif text-2xl font-medium text-[#103729] tabular-nums">
              {RESTAURANT_INFO.priceRange}
            </span>
            <p className="mt-1 text-xs text-[#5C544B]">
              Faixa de preço {RESTAURANT_INFO.priceLabel}
            </p>
          </div>

          {/* Horário resumido */}
          <div className="flex flex-col justify-center py-5 sm:pl-8">
            <span className="font-serif text-2xl font-medium text-[#103729] tabular-nums">
              11:30 às 14:30
            </span>
            <p className="mt-1 text-xs text-[#5C544B]">
              Almoço de segunda a sexta-feira
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
