import { useState } from 'react';
import type { PhotoSlot } from '../assets/photos';
import { BasilSprigIllustration } from './BotanicalMarks';

interface PhotoFrameProps {
  slot: PhotoSlot;
  aspectClass?: string;
  variant?: 'light' | 'dark';
  priority?: boolean;
  showCaption?: boolean;
  className?: string;
}

/**
 * Moldura editorial preparada para receber fotografias oficiais do Restaurante Manjericão.
 * Quando `slot.src` estiver preenchido, exibe a fotografia com enquadramento responsivo.
 * Enquanto estiver vazio (`null`), mantém composição editorial coerente com a identidade da marca.
 */
export function PhotoFrame({
  slot,
  aspectClass = 'aspect-[4/5]',
  variant = 'light',
  priority = false,
  showCaption = true,
  className = '',
}: PhotoFrameProps) {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  const showImage = Boolean(slot.src) && !hasError;
  const isDark = variant === 'dark';

  return (
    <figure className={`group flex flex-col ${className}`}>
      <div
        className={`relative w-full overflow-hidden rounded-lg border transition-colors duration-300 ${aspectClass} ${
          isDark
            ? 'border-[#F5F0E5]/20 bg-[#123F2F] editorial-grain-dark'
            : 'border-[#164B38]/18 bg-[#EAE2D0] editorial-grain'
        }`}
      >
        {showImage ? (
          <img
            src={slot.src!}
            alt={slot.alt}
            referrerPolicy="no-referrer"
            loading={priority ? 'eager' : 'lazy'}
            onLoad={() => setIsLoaded(true)}
            onError={() => setHasError(true)}
            className={`h-full w-full object-cover transition-all duration-700 ease-out group-hover:scale-[1.015] ${
              isLoaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ) : (
          <div className="relative flex h-full w-full flex-col items-center justify-between p-6 sm:p-8">
            {/* Moldura interna sutil com marcas de registro editoriais */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-3.5 rounded border sm:inset-5 ${
                isDark ? 'border-[#F5F0E5]/12' : 'border-[#164B38]/12'
              }`}
            />
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute top-3.5 left-3.5 h-3 w-3 border-t border-l sm:top-5 sm:left-5 ${
                isDark ? 'border-[#D97732]/75' : 'border-[#164B38]/45'
              }`}
            />
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute top-3.5 right-3.5 h-3 w-3 border-t border-r sm:top-5 sm:right-5 ${
                isDark ? 'border-[#D97732]/75' : 'border-[#164B38]/45'
              }`}
            />
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute bottom-3.5 left-3.5 h-3 w-3 border-b border-l sm:bottom-5 sm:left-5 ${
                isDark ? 'border-[#D97732]/75' : 'border-[#164B38]/45'
              }`}
            />
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute right-3.5 bottom-3.5 h-3 w-3 border-r border-b sm:right-5 sm:bottom-5 ${
                isDark ? 'border-[#D97732]/75' : 'border-[#164B38]/45'
              }`}
            />

            {/* Topo discreto da lâmina */}
            <div
              className={`relative z-10 flex w-full items-center justify-between px-2 text-xs tracking-wide ${
                isDark ? 'text-[#F5F0E5]/65' : 'text-[#5C544B]'
              }`}
            >
              <span className="font-serif italic">{slot.figureNumber}</span>
              <span className="tabular-nums">{slot.recommendedRatio}</span>
            </div>

            {/* Centro botânico editorial */}
            <div className="relative z-10 flex flex-col items-center text-center">
              <BasilSprigIllustration
                className={`h-24 w-20 transition-transform duration-500 ease-out group-hover:-translate-y-0.5 sm:h-32 sm:w-28 ${
                  isDark ? 'text-[#F5F0E5]/45' : 'text-[#164B38]/40'
                }`}
              />
              <p
                className={`mt-4 font-serif text-base font-medium sm:text-lg ${
                  isDark ? 'text-[#F5F0E5]/90' : 'text-[#164B38]'
                }`}
              >
                {slot.slotTitle}
              </p>
              <p
                className={`mt-1 max-w-[26ch] text-xs leading-relaxed ${
                  isDark ? 'text-[#F5F0E5]/65' : 'text-[#5C544B]'
                }`}
              >
                Espaço reservado para fotografia real do restaurante
              </p>
            </div>

            {/* Rodapé sutil com referência de substituição */}
            <div
              className={`relative z-10 flex w-full items-center justify-center border-t pt-3 text-[11px] ${
                isDark
                  ? 'border-[#F5F0E5]/10 text-[#F5F0E5]/50'
                  : 'border-[#164B38]/10 text-[#5C544B]/80'
              }`}
            >
              <span>{slot.recommendedFile}</span>
            </div>
          </div>
        )}
      </div>

      {showCaption && (
        <figcaption
          className={`mt-2.5 flex items-baseline justify-between gap-4 text-xs ${
            isDark ? 'text-[#F5F0E5]/70' : 'text-[#5C544B]'
          }`}
        >
          <span className="font-serif italic">
            {slot.figureNumber} — {slot.caption}
          </span>
        </figcaption>
      )}
    </figure>
  );
}
