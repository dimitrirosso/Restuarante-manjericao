import { RESTAURANT_PHOTOS } from '../assets/photos';
import { EXPERIENCE_HIGHLIGHTS } from '../config/restaurant';
import { BasilLogoMark } from './BotanicalMarks';
import { PhotoFrame } from './PhotoFrame';
import { Reveal } from './Reveal';

export function Experiencia() {
  return (
    <section
      id="experiencia"
      className="relative overflow-hidden bg-[#164B38] py-20 text-[#F5F0E5] sm:py-24 lg:py-32"
    >
      {/* Textura sutil de fundo */}
      <div
        aria-hidden="true"
        className="editorial-grain-dark pointer-events-none absolute inset-0 opacity-60"
      />

      <div className="relative mx-auto max-w-6xl px-6 lg:px-10">
        {/* Cabeçalho */}
        <Reveal>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2.5 text-sm font-medium tracking-[0.01em] text-[#E9A16B]">
                <BasilLogoMark className="h-4 w-4" />
                <span>02. Uma Experiência Acolhedora</span>
              </div>
              <h2 className="mt-3 font-serif text-3xl leading-[1.15] font-medium tracking-[0.005em] text-[#F5F0E5] sm:text-4xl lg:text-[2.85rem]">
                Mais do que uma refeição,{' '}
                <em className="font-normal text-[#F5F0E5]/90 italic">
                  um momento especial.
                </em>
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="max-w-[44ch] text-base leading-relaxed tracking-[0.01em] text-[#F5F0E5]/82">
                O Manjericão é um convite para aproveitar uma boa refeição em um
                ambiente agradável, com a simplicidade e o carinho da
                gastronomia caseira.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Espaço para fotografias do ambiente */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:mt-16 lg:grid-cols-12 lg:items-stretch lg:gap-8">
          <Reveal delay={0.08} className="lg:col-span-8">
            <PhotoFrame
              slot={RESTAURANT_PHOTOS.experienciaSalao}
              aspectClass="aspect-[16/10]"
              variant="dark"
              className="h-full"
            />
          </Reveal>
          <Reveal delay={0.16} className="lg:col-span-4">
            <PhotoFrame
              slot={RESTAURANT_PHOTOS.experienciaDetalhe}
              aspectClass="aspect-[4/5] lg:aspect-auto lg:h-full lg:min-h-[340px]"
              variant="dark"
              className="h-full"
            />
          </Reveal>
        </div>

        {/* Quatro destaques sutis com divisores hairline */}
        <div className="mt-14 grid grid-cols-1 gap-8 border-t border-[#F5F0E5]/18 pt-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-8">
          {EXPERIENCE_HIGHLIGHTS.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.06}>
              <div className="flex flex-col">
                <span className="font-serif text-xs text-[#E9A16B] tabular-nums">
                  0{index + 1}
                </span>
                <h3 className="mt-2 font-serif text-lg font-medium tracking-[0.01em] text-[#F5F0E5]">
                  {item.label}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#F5F0E5]/74">
                  {item.detail}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
