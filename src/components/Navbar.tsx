import React, { useState } from "react";
import { Fuel, MessageSquare, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";

/** Ícone oficial do WhatsApp (SVG) */
const WhatsAppIcon = ({ className = "h-5 w-5" }: { className?: string }) => (
  <svg
    viewBox="0 0 32 32"
    aria-hidden="true"
    focusable="false"
    className={className}
    fill="currentColor"
  >
    <path d="M19.11 17.41c-.29-.15-1.69-.82-1.96-.91-.26-.1-.45-.15-.64.15-.18.29-.73.91-.9 1.1-.17.2-.33.22-.61.08-.29-.15-1.22-.45-2.32-1.45-.86-.77-1.44-1.72-1.61-2.01-.17-.29-.02-.45.13-.59.13-.13.29-.34.44-.51.15-.17.2-.29.29-.49.1-.2.05-.37-.02-.52-.07-.15-.64-1.55-.88-2.13-.23-.55-.47-.48-.64-.49l-.55-.01c-.2 0-.52.08-.79.37-.27.29-1.03 1.01-1.03 2.47 0 1.46 1.05 2.88 1.2 3.08.15.2 2.07 3.17 5.02 4.45.7.3 1.25.48 1.68.61.71.23 1.36.2 1.87.12.57-.08 1.69-.69 1.93-1.36.24-.67.24-1.24.17-1.36-.07-.12-.26-.19-.55-.34zM16.01 3.2c-7.05 0-12.8 5.72-12.8 12.77 0 2.25.59 4.37 1.62 6.2L3.2 28.8l6.8-1.77c1.77.97 3.79 1.52 5.99 1.52 7.05 0 12.8-5.72 12.8-12.77s-5.75-12.78-12.78-12.78zm0 23.07c-1.98 0-3.82-.59-5.36-1.6l-.38-.24-4.04 1.05 1.08-3.94-.25-.4a10.42 10.42 0 0 1-1.62-5.56c0-5.76 4.7-10.43 10.48-10.43 5.77 0 10.48 4.67 10.48 10.43 0 5.75-4.71 10.43-10.4 10.43z"/>
  </svg>
);

/** Capsule com gradiente oficial do Instagram (fundo) */
const InstagramCapsule: React.FC<{ className?: string; href: string; title?: string }> = ({
  className = "",
  href,
  title = "Instagram",
}) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Abrir Instagram"
    title={title}
    className={`inline-flex items-center justify-center w-10 h-10 rounded-full text-white transition transform hover:scale-105
      shadow-md border border-white/10
      bg-[radial-gradient(circle_at_30%_107%,#fdf497_0%,#fdf497_5%,#fd5949_45%,#d6249f_60%,#285AEB_90%)]
      ${className}`}
  >
    <Instagram className="h-5 w-5" />
  </a>
);

/** Capsule com gradiente oficial do WhatsApp (fundo) */
const WhatsAppCapsule: React.FC<{ className?: string; href: string; title?: string }> = ({
  className = "",
  href,
  title = "WhatsApp",
}) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Abrir WhatsApp"
    title={title}
    className={`inline-flex items-center justify-center w-10 h-10 rounded-full text-white transition transform hover:scale-105
      shadow-md border border-white/10
      bg-[linear-gradient(135deg,#25D366_0%,#128C7E_100%)]
      ${className}`}
  >
    <WhatsAppIcon className="h-5 w-5" />
  </a>
);

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  const waHref = "https://wa.me/5592995199578?text=Quero%20ECONOFLEX";
  const igHref = "https://www.instagram.com/redutor_econoflex?igsh=MXdtc3NvaGF4bHYxcw=="; // troque pelo real

  return (
    <>
      {/* Top Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-secondary/95 backdrop-blur-md border-b border-white/10">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          {/* Left: logo */}
          <div className="flex items-center gap-3">
            <div className="relative flex items-center">
              <Fuel className="h-8 w-8 text-primary" />
              <div className="absolute -top-1 -right-1 w-2 h-2 bg-accent rounded-full" />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-sm font-extrabold text-white tracking-tight">ECONOFLEX</span>
              <span className="text-[10px] text-[#9CA3AF] -mt-0.5">Economizador de Combustível</span>
            </div>
          </div>

          {/* Right: desktop actions */}
          <div className="hidden md:flex items-center gap-3">
            {/* Icons com gradientes oficiais */}

            {/* CTA Comprar */}
            <Button
              variant="ghost"
              className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-gradient-to-r from-[#FF8A00] to-[#F59E0B] text-black font-semibold hover:scale-105 transform transition-all shadow-md"
              onClick={() => scrollToSection("pricing")}
              aria-label="Comprar agora - ir para seção preços"
            >
              Comprar agora
            </Button>
            <WhatsAppCapsule href={waHref} />
            <InstagramCapsule href={igHref} />

            {/* CTA WhatsApp (substituição com gradiente oficial) */}
           
          </div>

          {/* Mobile menu toggle */}
          <div className="md:hidden flex items-center gap-2">
            <button
              aria-label={mobileMenuOpen ? "Fechar menu" : "Abrir menu"}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-md bg-white/6 hover:bg-white/10 transition"
            >
              <svg
                className="w-6 h-6 text-white"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {mobileMenuOpen ? (
                  <path d="M18 6L6 18M6 6l12 12" />
                ) : (
                  <path d="M3 12h18M3 6h18M3 18h18" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile expanded menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-secondary/95 border-t border-white/6 backdrop-blur-sm">
            <div className="container mx-auto px-4 py-3 flex flex-col gap-3">
              {/* Social row com gradientes oficiais */}
              <div className="flex items-center gap-3">
                <InstagramCapsule href={igHref} className="w-11 h-11 rounded-xl" />
                <WhatsAppCapsule href={waHref} className="w-11 h-11 rounded-xl" />
              </div>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  scrollToSection("pricing");
                }}
                className="w-full text-left px-4 py-3 rounded-lg bg-gradient-to-r from-[#FF8A00] to-[#F59E0B] text-black font-semibold"
                aria-label="Comprar agora - menu mobile"
              >
                Comprar agora
              </button>

              {/* Substituição: botão completo de WhatsApp no mobile */}
              <button
                onClick={() => window.open(waHref, "_blank", "noopener,noreferrer")}
                className="w-full text-left px-4 py-3 rounded-lg text-white font-semibold
                  bg-[linear-gradient(135deg,#25D366_0%,#128C7E_100%)]"
                aria-label="Chamar no WhatsApp - menu mobile"
              >
                <div className="flex items-center gap-3">
                  <WhatsAppIcon className="h-5 w-5" />
                  <span>Chamar no WhatsApp</span>
                </div>
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Mobile CTA bar - fixo (substituição do quadrado por botão completo) */}
      <div
        className="fixed left-4 right-4 bottom-4 z-50 md:hidden"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <div className="bg-transparent">
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => scrollToSection("pricing")}
              className="inline-flex items-center justify-center gap-3 px-4 py-4 rounded-2xl bg-gradient-to-r from-[#FF8A00] to-[#F59E0B] text-black font-extrabold text-base shadow-2xl transform transition hover:scale-[1.02]"
              aria-label="Comprar agora - ação principal"
            >
              Comprar agora
            </button>

            <button
              onClick={() => window.open(waHref, "_blank", "noopener,noreferrer")}
              className="inline-flex items-center justify-center gap-3 px-4 py-4 rounded-2xl text-white font-extrabold text-base shadow-2xl transform transition hover:scale-[1.02]
                bg-[linear-gradient(135deg,#25D366_0%,#128C7E_100%)]"
              aria-label="Chamar no WhatsApp - ação principal"
              title="Chamar no WhatsApp"
            >
              <WhatsAppIcon className="h-6 w-6" />
              WhatsApp
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
