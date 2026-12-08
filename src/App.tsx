import { MessageCircle } from 'lucide-react';
import { Avaliacoes } from './components/Avaliacoes';
import { Experiencia } from './components/Experiencia';
import { Footer } from './components/Footer';
import { Gastronomia } from './components/Gastronomia';
import { Hero } from './components/Hero';
import { Horarios } from './components/Horarios';
import { InstagramSection } from './components/InstagramSection';
import { Localizacao } from './components/Localizacao';
import { Navbar } from './components/Navbar';
import { buildWhatsAppUrl } from './utils/links';

export default function App() {
  const whatsappUrl = buildWhatsAppUrl();

  return (
    <div className="min-h-screen bg-[#F5F0E5] text-[#302B25]">
        <a
          href="#conteudo-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-[#164B38] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#F5F0E5]"
        >
          Ir para o conteúdo principal
        </a>

        <Navbar />

        <main id="conteudo-principal">
          <Hero />
          <Gastronomia />
          <Experiencia />
          <Avaliacoes />
          <Horarios />
          <Localizacao />
          <InstagramSection />
        </main>

        <Footer />

        {/* Atalho discreto de WhatsApp no mobile */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Conversar pelo WhatsApp com o Restaurante Manjericão"
          className="fixed right-5 bottom-5 z-30 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#164B38] text-[#F5F0E5] shadow-md ring-1 ring-[#F5F0E5]/25 transition-transform duration-200 hover:scale-105 hover:bg-[#103729] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D97732] md:hidden"
        >
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
        </a>
      </div>
  );
}
