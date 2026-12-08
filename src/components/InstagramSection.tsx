import { useState } from 'react';
import { ArrowUpRight, Instagram } from 'lucide-react';
import { INSTAGRAM_POSTS, type InstagramPostSlot } from '../assets/photos';
import { INSTAGRAM_HANDLE, INSTAGRAM_PROFILE_URL } from '../config/restaurant';
import { buildInstagramPostUrl } from '../utils/links';
import { BasilLogoMark } from './BotanicalMarks';
import { Reveal } from './Reveal';

interface InstagramTileProps {
  post: InstagramPostSlot;
}

function InstagramTile({ post }: InstagramTileProps) {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  const showImage = Boolean(post.src) && !hasError;
  const href = buildInstagramPostUrl(post.postUrl, INSTAGRAM_PROFILE_URL);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Abrir publicação ${post.slotNumber} de ${INSTAGRAM_HANDLE} no Instagram`}
      className="group relative block aspect-square w-full overflow-hidden rounded-lg border border-[#164B38]/16 bg-[#E6DEC9] transition-colors duration-300 hover:border-[#164B38]/35 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#164B38]"
    >
      {showImage ? (
        <img
          src={post.src!}
          alt={post.alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onLoad={() => setIsLoaded(true)}
          onError={() => setHasError(true)}
          className={`h-full w-full object-cover transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.045] motion-reduce:group-hover:scale-100 ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ) : (
        <div className="editorial-grain relative flex h-full w-full flex-col items-center justify-between p-4 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] motion-reduce:group-hover:scale-100 sm:p-6">
          {/* Moldura interna sutil */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-2.5 rounded border border-[#164B38]/11 sm:inset-3.5"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-2.5 left-2.5 h-2.5 w-2.5 border-t border-l border-[#164B38]/40 sm:top-3.5 sm:left-3.5"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-2.5 left-2.5 h-2.5 w-2.5 border-b border-l border-[#164B38]/40 sm:bottom-3.5 sm:left-3.5"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-2.5 bottom-2.5 h-2.5 w-2.5 border-r border-b border-[#164B38]/40 sm:right-3.5 sm:bottom-3.5"
          />

          {/* Numeração discreta */}
          <div className="relative z-10 flex w-full items-center justify-between px-1 text-[11px] text-[#5C544B] tabular-nums">
            <span className="font-serif italic">#{post.slotNumber}</span>
          </div>

          {/* Centro botânico */}
          <div className="relative z-10 flex flex-col items-center text-center">
            <BasilLogoMark className="h-9 w-9 text-[#164B38]/38 sm:h-11 sm:w-11" />
            <p className="mt-2.5 font-serif text-xs font-medium text-[#164B38]/90 sm:text-sm">
              Publicação {post.slotNumber}
            </p>
            <p className="mt-0.5 hidden text-[11px] text-[#5C544B] sm:block">
              Espaço reservado
            </p>
          </div>

          {/* Referência discreta do arquivo */}
          <span className="relative z-10 text-[10px] text-[#5C544B]/75 sm:text-[11px]">
            {post.recommendedFile}
          </span>
        </div>
      )}

      {/* Ícone do Instagram sempre visível de forma discreta no canto superior direito */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-3 right-3 z-10 inline-flex h-8 w-8 items-center justify-center rounded-md transition-opacity duration-200 group-hover:opacity-0 sm:top-4 sm:right-4 ${
          showImage
            ? 'bg-[#103729]/60 text-[#F5F0E5] backdrop-blur-xs'
            : 'bg-[#F5F0E5]/75 text-[#164B38]/75'
        }`}
      >
        <Instagram className="h-4 w-4" />
      </span>

      {/* Overlay sutil ao passar o mouse */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center gap-2 bg-[#103729]/72 px-4 text-center text-[#F5F0E5] opacity-0 transition-opacity duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-100"
      >
        <Instagram className="h-6 w-6 text-[#E9A16B]" />
        <span className="text-xs font-medium tracking-wide sm:text-sm">
          Ver no Instagram
        </span>
      </div>
    </a>
  );
}

export function InstagramSection() {
  return (
    <section
      id="instagram"
      className="border-t border-[#164B38]/12 bg-[#EDE6D6] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        {/* Cabeçalho editorial */}
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#D97732]">
                06. Nosso Instagram
              </p>
              <h2 className="mt-3 font-serif text-3xl leading-[1.15] font-medium text-[#103729] sm:text-4xl lg:text-[2.85rem]">
                Um pouco mais do Manjericão.
              </h2>
              <p className="mt-4 max-w-[50ch] text-base leading-relaxed text-[#302B25]/85">
                Acompanhe nosso dia a dia, conheça nossa gastronomia e fique por
                dentro de tudo que acontece por aqui.
              </p>
            </div>

            <div className="shrink-0">
              <a
                href={INSTAGRAM_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border-b border-[#164B38]/30 pb-1 text-sm font-medium text-[#164B38] transition-colors duration-200 hover:border-[#D97732] hover:text-[#103729] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#164B38]"
              >
                <Instagram
                  className="h-4 w-4 text-[#D97732]"
                  aria-hidden="true"
                />
                <span>{INSTAGRAM_HANDLE}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </Reveal>

        {/* Grade 3x2 no desktop / 2 colunas no mobile */}
        <div className="mt-10 grid grid-cols-2 gap-3.5 sm:gap-5 lg:mt-14 lg:grid-cols-3 lg:gap-6">
          {INSTAGRAM_POSTS.map((post, index) => (
            <Reveal key={post.id} delay={(index % 3) * 0.08}>
              <InstagramTile post={post} />
            </Reveal>
          ))}
        </div>

        {/* Chamada para ação */}
        <Reveal delay={0.16}>
          <div className="mt-10 flex flex-col items-center text-center sm:mt-12">
            <a
              href={INSTAGRAM_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-md bg-[#164B38] px-6 py-3.5 text-sm font-medium text-[#F5F0E5] transition-colors duration-200 hover:bg-[#103729] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D97732] sm:px-8"
            >
              <Instagram className="h-4 w-4 shrink-0 text-[#E9A16B]" aria-hidden="true" />
              <span className="sm:whitespace-nowrap">
                {INSTAGRAM_HANDLE} — Siga no Instagram
              </span>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#F5F0E5]/80" aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
