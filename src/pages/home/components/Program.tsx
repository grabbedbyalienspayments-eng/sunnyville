import { useScrollReveal } from '../../../hooks/useScrollReveal';

export default function Program() {
  const headerRef = useScrollReveal<HTMLDivElement>();
  const cardsRef = useScrollReveal<HTMLDivElement>({ threshold: 0.08 });
  const ctaRef = useScrollReveal<HTMLDivElement>();

  const handleNav = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="program"
      className="relative py-32 overflow-hidden"
      style={{ fontFamily: "'Nunito', sans-serif" }}
    >
      {/* Full-bleed background */}
      <div className="absolute inset-0">
        <img
          src="/images/program-bg-001.webp"
          alt="Program Sunnyville"
          className="w-full h-full object-cover object-top"
          loading="lazy"
        />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(254,252,247,0.96) 0%, rgba(254,252,247,0.93) 100%)' }}></div>
      </div>

      <div className="section-number left-10 top-10" style={{ color: '#F5B800' }}>04</div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        <div ref={headerRef} className="text-center mb-16">
          <div data-reveal="fade" className="flex items-center justify-center gap-4 mb-6">
            <div className="h-px w-12" style={{ background: '#F5B800' }}></div>
            <span className="text-xs font-bold uppercase tracking-[0.2em]" style={{ color: '#F5B800' }}>Flexibilitate pentru familii</span>
            <div className="h-px w-12" style={{ background: '#F5B800' }}></div>
          </div>
          <h4 data-reveal="up" data-delay="80">
            <a href="#program" className="block leading-tight" style={{ fontSize: 'clamp(36px, 4vw, 50px)' }}>
              <span className="font-extrabold" style={{ color: '#1A2530' }}>Programul </span>
              <span style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic', color: '#F5B800', fontWeight: 700 }}>Sunnyville</span>
            </a>
          </h4>
          <p data-reveal="up" data-delay="180" className="text-gray-500 mt-4 mx-auto" style={{ fontSize: '17px', maxWidth: '480px', lineHeight: 1.7 }}>
            Program gândit pentru familii active, într-un mediu <strong style={{ color: '#1A2530' }}>stabil și atent</strong>.
          </p>
        </div>

        <div ref={cardsRef} className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-12">

          {/* Card 1 */}
          <div data-reveal="left" className="relative rounded-3xl overflow-hidden card-lift" style={{ background: '#FFFFFF', border: '1.5px solid rgba(245,184,0,0.20)', boxShadow: '0 8px 48px rgba(26,37,48,0.08)' }}>
            <div className="p-10">
              <div className="mb-6">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4" style={{ background: '#FFF0A8', border: '1.5px solid rgba(245,184,0,0.30)' }}>
                  <i className="ri-sun-line text-sm" style={{ color: '#F5B800' }}></i>
                  <span className="text-xs font-bold uppercase tracking-wider" style={{ color: '#B8920A' }}>Program scurt</span>
                </div>
                <div className="font-extrabold leading-none" style={{ fontFamily: "'Playfair Display', serif", fontSize: '52px', color: '#1A2530', letterSpacing: '-0.02em' }}>
                  08:00<span style={{ color: '#F5B800', fontStyle: 'italic' }}> – </span>12:30
                </div>
              </div>
              <p className="text-gray-500 leading-relaxed mb-8" style={{ fontSize: '15px', lineHeight: 1.8 }}>
                O variantă potrivită pentru un ritm mai scurt, cu timp de acomodare, activități educative și experiențe zilnice adaptate vârstei copilului.
              </p>
              <ul className="flex flex-col gap-3">
                {['Mic dejun inclus', 'Activități educative', 'Timp de joacă liber', 'Acomodare blândă'].map((f) => (
                  <li key={f} className="flex items-center gap-3">
                    <div className="w-5 h-5 flex items-center justify-center rounded-full flex-shrink-0" style={{ background: 'rgba(245,184,0,0.15)' }}>
                      <i className="ri-check-line text-xs" style={{ color: '#F5B800' }}></i>
                    </div>
                    <span className="text-gray-700 text-sm font-semibold">{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Card 2 highlighted */}
          <div data-reveal="right" data-delay="150" className="relative rounded-3xl overflow-hidden card-lift" style={{ background: 'linear-gradient(145deg, #1A2530 0%, #2C3A4A 100%)', boxShadow: '0 20px 80px rgba(26,37,48,0.25)' }}>
            <div className="absolute top-0 right-0 px-5 py-2 rounded-bl-2xl text-xs font-bold uppercase tracking-wider" style={{ background: '#F5B800', color: '#1A2530' }}>Recomandat</div>
            <div className="p-10">
              <div className="mb-6">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4" style={{ background: 'rgba(245,184,0,0.15)', border: '1.5px solid rgba(245,184,0,0.25)' }}>
                  <i className="ri-time-line text-sm" style={{ color: '#F5B800' }}></i>
                  <span className="text-xs font-bold uppercase tracking-wider" style={{ color: '#F5B800' }}>Program lung</span>
                </div>
                <div className="font-extrabold leading-none" style={{ fontFamily: "'Playfair Display', serif", fontSize: '52px', color: '#FFFFFF', letterSpacing: '-0.02em' }}>
                  08:00<span style={{ color: '#F5B800', fontStyle: 'italic' }}> – </span>18:00
                </div>
              </div>
              <p className="leading-relaxed mb-8" style={{ color: 'rgba(255,255,255,0.65)', fontSize: '15px', lineHeight: 1.8 }}>
                O zi completă pentru părinții care au nevoie de mai multă flexibilitate, într-un mediu organizat, cu activități, momente de rutină și atenție constantă pentru copil.
              </p>
              <ul className="flex flex-col gap-3">
                {['Trei mese incluse', 'Siestă liniștită', 'Activități variate', 'Asistență permanentă'].map((f) => (
                  <li key={f} className="flex items-center gap-3">
                    <div className="w-5 h-5 flex items-center justify-center rounded-full flex-shrink-0" style={{ background: 'rgba(245,184,0,0.20)' }}>
                      <i className="ri-check-line text-xs" style={{ color: '#F5B800' }}></i>
                    </div>
                    <span className="text-sm font-semibold" style={{ color: 'rgba(255,255,255,0.80)' }}>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div ref={ctaRef} className="text-center">
          <div data-reveal="fade">
            <button
              onClick={() => handleNav('#contact')}
              className="inline-flex items-center gap-2 font-bold cursor-pointer transition-all duration-300 hover:gap-3 group"
              style={{ color: '#F5B800', fontSize: '17px' }}
            >
              Programează o vizită
              <i className="ri-arrow-right-line transition-transform duration-300 group-hover:translate-x-1"></i>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
