import { RESTAURANT_PHOTOS } from '../assets/photos';
import { GASTRONOMY_PILLARS } from '../config/restaurant';
import { HerbDivider } from './BotanicalMarks';
import { PhotoFrame } from './PhotoFrame';
import { Reveal } from './Reveal';

export function Gastronomia() {
  return (
    <section
      id="gastronomia"
      className="bg-[#F5F0E5] py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        {/* Cabeçalho editorial */}
        <Reveal>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="lg:col-span-7">
              <p className="text-sm font-medium text-[#D97732]">
                01. Nossa Gastronomia
              </p>
              <h2 className="mt-3 font-serif text-3xl leading-[1.15] font-medium text-[#103729] sm:text-4xl lg:text-[2.85rem]">
                O sabor acolhedor da comida caseira.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="max-w-[44ch] text-base leading-relaxed text-[#302B25]/85">
                Uma experiência gastronômica pensada para quem aprecia uma boa
                refeição, com aquele clima acolhedor que transforma o almoço em
                um momento especial.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 border-t border-[#164B38]/14 pt-12 lg:mt-16 lg:pt-16">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-12">
            {/* Três pilares em lista editorial numerada */}
            <div className="flex flex-col lg:col-span-5">
              <ol className="divide-y divide-[#164B38]/14 border-b border-[#164B38]/14">
                {GASTRONOMY_PILLARS.map((pillar, index) => (
                  <Reveal key={pillar.number} delay={index * 0.08}>
                    <li className="flex gap-5 py-7 first:pt-0">
                      <span className="font-serif text-xl font-medium text-[#D97732] tabular-nums">
                        {pillar.number}.
                      </span>
                      <div>
                        <h3 className="font-serif text-xl font-medium text-[#103729] sm:text-2xl">
                          {pillar.title}
                        </h3>
                        <p className="mt-2 max-w-[36ch] text-[15px] leading-relaxed text-[#5C544B]">
                          {pillar.description}
                        </p>
                      </div>
                    </li>
                  </Reveal>
                ))}
              </ol>

              <Reveal delay={0.24}>
                <div className="mt-8 flex items-center gap-4 text-[#164B38]">
                  <HerbDivider className="h-4 w-14 shrink-0" />
                  <p className="font-serif text-sm text-[#5C544B] italic">
                    Simplicidade, cuidado e acolhimento no almoço da Zona Sul.
                  </p>
                </div>
              </Reveal>
            </div>

            {/* Composição assimétrica de fotografias */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-12 sm:items-start lg:col-span-7">
              <Reveal delay={0.1} className="sm:col-span-7">
                <PhotoFrame
                  slot={RESTAURANT_PHOTOS.gastronomiaBuffet}
                  aspectClass="aspect-[4/3]"
                />
              </Reveal>
              <Reveal delay={0.18} className="sm:col-span-5 sm:mt-12">
                <PhotoFrame
                  slot={RESTAURANT_PHOTOS.gastronomiaCaseira}
                  aspectClass="aspect-[3/4]"
                />
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
