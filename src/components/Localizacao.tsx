import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { RESTAURANT_INFO } from '../config/restaurant';
import {
  buildGoogleMapsEmbedUrl,
  buildGoogleMapsSearchUrl,
  buildPhoneHref,
  buildWhatsAppUrl,
} from '../utils/links';
import { Reveal } from './Reveal';

export function Localizacao() {
  const [copied, setCopied] = useState(false);

  const mapsUrl = buildGoogleMapsSearchUrl();
  const embedUrl = buildGoogleMapsEmbedUrl();
  const whatsappUrl = buildWhatsAppUrl();
  const phoneHref = buildPhoneHref();

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(RESTAURANT_INFO.addressFull);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback silencioso caso o navegador bloqueie a área de transferência
      const textarea = document.createElement('textarea');
      textarea.value = RESTAURANT_INFO.addressFull;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'absolute';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <section
      id="localizacao"
      className="bg-[#F5F0E5] py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#D97732]">
              05. Localização e Contato
            </p>
            <h2 className="mt-3 font-serif text-3xl leading-[1.15] font-medium text-[#103729] sm:text-4xl lg:text-[2.85rem]">
              Fácil de chegar, simples de falar com a gente.
            </h2>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-8 lg:mt-14 lg:grid-cols-12 lg:gap-10">
          {/* Área 1: Localização e Mapa */}
          <Reveal delay={0.06} className="flex flex-col lg:col-span-7">
            <div className="flex h-full flex-col justify-between rounded-lg border border-[#164B38]/14 bg-[#EFE9DB]/60 p-6 sm:p-8">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-serif text-2xl font-medium text-[#103729]">
                      Localização
                    </h3>
                    <p className="mt-3 text-base font-medium text-[#164B38]">
                      {RESTAURANT_INFO.name}
                    </p>
                    <address className="mt-1 max-w-[42ch] text-[15px] leading-relaxed text-[#302B25]/85 not-italic">
                      {RESTAURANT_INFO.addressFull}.
                    </address>
                  </div>
                  <MapPin
                    className="mt-1 h-5 w-5 shrink-0 text-[#D97732]"
                    aria-hidden="true"
                  />
                </div>

                {/* Mapa incorporado do Google Maps */}
                <div className="mt-6 overflow-hidden rounded-md border border-[#164B38]/15 bg-[#E6DEC9]">
                  <iframe
                    title="Mapa do Restaurante Manjericão em Ipanema, Porto Alegre"
                    src={embedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-64 w-full border-0 sm:h-72"
                  />
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-md bg-[#164B38] px-5 py-2.5 text-sm font-medium text-[#F5F0E5] transition-colors duration-200 hover:bg-[#103729] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D97732]"
                >
                  <span>Abrir no Google Maps</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-md border border-[#164B38]/25 bg-transparent px-4 py-2.5 text-sm font-medium text-[#164B38] transition-colors duration-200 hover:border-[#164B38] hover:bg-[#164B38]/6 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#164B38]"
                >
                  {copied ? (
                    <>
                      <Check
                        className="h-4 w-4 text-[#164B38]"
                        aria-hidden="true"
                      />
                      <span>Endereço copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>Copiar endereço</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </Reveal>

          {/* Área 2: Contato / WhatsApp */}
          <Reveal delay={0.14} className="flex flex-col lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-lg bg-[#164B38] p-7 text-[#F5F0E5] sm:p-9">
              <div>
                <p className="text-sm font-medium tracking-[0.01em] text-[#E9A16B]">
                  Atendimento direto
                </p>
                <h3 className="mt-2 font-serif text-2xl font-medium text-[#F5F0E5] sm:text-3xl">
                  Contato
                </h3>
                <p className="mt-4 text-[15px] leading-relaxed text-[#F5F0E5]/82">
                  Tire suas dúvidas ou fale diretamente com nossa equipe pelo
                  WhatsApp. Teremos prazer em atender você.
                </p>

                <div className="mt-8 border-t border-[#F5F0E5]/18 pt-6">
                  <p className="text-xs tracking-wide text-[#F5F0E5]/68">
                    Telefone / WhatsApp
                  </p>
                  <a
                    href={phoneHref}
                    className="mt-2 inline-flex items-center gap-2.5 font-serif text-2xl font-medium text-[#F5F0E5] tabular-nums transition-colors hover:text-[#E9A16B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E9A16B] sm:text-[1.7rem]"
                  >
                    <Phone
                      className="h-5 w-5 text-[#E9A16B]"
                      aria-hidden="true"
                    />
                    <span>{RESTAURANT_INFO.phoneDisplay}</span>
                  </a>
                </div>
              </div>

              <div className="mt-10 space-y-4">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-md bg-[#F5F0E5] px-6 py-3.5 text-sm font-semibold text-[#103729] transition-colors duration-200 hover:bg-[#EDE6D6] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E9A16B]"
                >
                  <MessageCircle className="h-4 w-4 text-[#164B38]" aria-hidden="true" />
                  <span>Conversar pelo WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4 text-[#164B38]" aria-hidden="true" />
                </a>

                <p className="text-xs leading-relaxed text-[#F5F0E5]/68">
                  Inicia a conversa com a mensagem: “
                  {RESTAURANT_INFO.whatsappDefaultMessage}”
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
