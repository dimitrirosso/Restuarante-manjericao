import { ArrowUpRight, Star } from 'lucide-react';
import { RESTAURANT_INFO, TESTIMONIALS } from '../config/restaurant';
import { buildGoogleReviewsSearchUrl } from '../utils/links';
import { Reveal } from './Reveal';

export function Avaliacoes() {
  const reviewsUrl = buildGoogleReviewsSearchUrl();

  return (
    <section
      id="avaliacoes"
      className="bg-[#F5F0E5] py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        {/* Cabeçalho com resumo Google */}
        <Reveal>
          <div className="flex flex-col gap-8 border-b border-[#164B38]/14 pb-10 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-medium text-[#D97732]">
                03. Avaliações
              </p>
              <h2 className="mt-3 font-serif text-3xl leading-[1.15] font-medium text-[#103729] sm:text-4xl lg:text-[2.85rem]">
                Quem conhece, recomenda.
              </h2>
            </div>

            <div className="flex flex-col gap-1.5 lg:items-end">
              <div className="flex items-center gap-3">
                <span className="font-serif text-3xl font-medium text-[#103729] tabular-nums sm:text-4xl">
                  {RESTAURANT_INFO.ratingScore}
                  <span className="text-xl text-[#5C544B]">
                    /{RESTAURANT_INFO.ratingMax}
                  </span>
                </span>
                <div
                  className="flex items-center gap-1 text-[#D97732]"
                  aria-label="Nota 4,7 de 5 no Google"
                >
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star
                      key={index}
                      className="h-4 w-4 fill-current"
                      aria-hidden="true"
                    />
                  ))}
                </div>
              </div>
              <p className="text-sm text-[#5C544B] tabular-nums">
                Nota {RESTAURANT_INFO.ratingScore} de {RESTAURANT_INFO.ratingMax}{' '}
                no Google · {RESTAURANT_INFO.ratingCount} avaliações
              </p>
            </div>
          </div>
        </Reveal>

        {/* Três depoimentos reais em composição editorial */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:mt-14 lg:grid-cols-3 lg:gap-10">
          {TESTIMONIALS.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.08} className="flex">
              <article className="flex h-full w-full flex-col justify-between rounded-lg border border-[#164B38]/14 bg-[#EFE9DB]/60 p-7 sm:p-8">
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div
                      className="flex items-center gap-1 text-[#D97732]"
                      aria-label={`${item.rating} de 5 estrelas`}
                    >
                      {Array.from({ length: item.rating }).map((_, i) => (
                        <Star
                          key={i}
                          className="h-3.5 w-3.5 fill-current"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <span
                      aria-hidden="true"
                      className="font-serif text-3xl leading-none text-[#164B38]/25 select-none"
                    >
                      “
                    </span>
                  </div>

                  <blockquote className="mt-5 font-serif text-lg leading-[1.6] text-[#103729] italic sm:text-[1.18rem]">
                    “{item.quote}”
                  </blockquote>
                </div>

                <footer className="mt-8 border-t border-[#164B38]/12 pt-4">
                  <p className="text-xs font-medium text-[#5C544B]">
                    {item.label}
                  </p>
                </footer>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Link para avaliações no Google */}
        <Reveal delay={0.2}>
          <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[#164B38]/14 pt-8 sm:flex-row sm:items-center">
            <p className="text-sm text-[#5C544B]">
              Depoimentos públicos de clientes do Restaurante Manjericão.
            </p>
            <a
              href={reviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-md border border-[#164B38]/30 px-5 py-2.5 text-sm font-medium text-[#164B38] transition-colors duration-200 hover:border-[#164B38] hover:bg-[#164B38] hover:text-[#F5F0E5] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#164B38]"
            >
              <span>Ver avaliações no Google</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
