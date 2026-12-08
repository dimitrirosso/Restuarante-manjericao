import { useMemo } from 'react';
import { Clock } from 'lucide-react';
import { OPENING_HOURS, getOperatingStatus } from '../utils/hours';
import { Reveal } from './Reveal';

export function Horarios() {
  const status = useMemo(() => getOperatingStatus(new Date()), []);

  return (
    <section
      id="horarios"
      className="border-y border-[#164B38]/12 bg-[#EDE6D6] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          {/* Coluna esquerda: título e resumo */}
          <Reveal className="lg:col-span-5">
            <p className="text-sm font-medium text-[#D97732]">
              04. Horários de Funcionamento
            </p>
            <h2 className="mt-3 font-serif text-3xl leading-[1.15] font-medium text-[#103729] sm:text-4xl lg:text-[2.75rem]">
              Esperamos por você.
            </h2>
            <p className="mt-5 max-w-[38ch] text-base leading-relaxed text-[#302B25]/85">
              Servimos almoço em formato buffet de segunda a sexta-feira, das
              11:30 às 14:30.
            </p>

            {/* Indicação clara do horário atual (texto explícito + contraste acessível) */}
            <div className="mt-8 border-t border-[#164B38]/16 pt-6">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#164B38]">
                <Clock className="h-4 w-4 text-[#D97732]" aria-hidden="true" />
                <span>{status.statusLabel}</span>
              </div>
              <p className="mt-1 text-sm text-[#5C544B]">{status.detailLabel}</p>
            </div>
          </Reveal>

          {/* Coluna direita: grade limpa dos 7 dias */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <dl className="divide-y divide-[#164B38]/14 border-y border-[#164B38]/14">
              {OPENING_HOURS.map((day) => {
                const isToday = day.dayIndex === status.todayIndex;
                return (
                  <div
                    key={day.dayName}
                    className={`flex items-center justify-between gap-4 px-3 py-4 transition-colors sm:px-5 sm:py-[18px] ${
                      isToday
                        ? 'bg-[#164B38]/8'
                        : day.isOpenDay
                          ? 'bg-transparent'
                          : 'bg-[#E5DEC9]/55'
                    }`}
                  >
                    <dt className="flex items-baseline gap-2.5 text-[15px] sm:text-base">
                      <span
                        className={
                          day.isOpenDay
                            ? 'font-medium text-[#103729]'
                            : 'font-normal text-[#5C544B]'
                        }
                      >
                        {day.dayName}
                      </span>
                      {isToday && (
                        <span className="text-xs font-medium text-[#D97732]">
                          · Hoje
                        </span>
                      )}
                    </dt>

                    <dd
                      className={`text-right text-[15px] tabular-nums sm:text-base ${
                        day.isOpenDay
                          ? 'font-medium text-[#164B38]'
                          : 'font-serif text-[#5C544B] italic'
                      }`}
                    >
                      {day.hoursLabel}
                    </dd>
                  </div>
                );
              })}
            </dl>
            <p className="mt-4 text-xs text-[#5C544B]">
              Horário de Brasília (Porto Alegre — RS). Aos sábados e domingos o
              restaurante permanece fechado.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
