import { useScrollReveal } from '../../../hooks/useScrollReveal';

export default function CtaFinal() {
  const leftRef = useScrollReveal<HTMLDivElement>({ threshold: 0.08 });
  const rightRef = useScrollReveal<HTMLDivElement>({ threshold: 0.08 });

  const handleNav = () => {
    const el = document.querySelector('#contact');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className="relative overflow-hidden section-arc" style={{ fontFamily: "'Nunito', sans-serif", minHeight: '580px' }}>
      <div className="grid lg:grid-cols-2 min-h-full">

        {/* LEFT — dark editorial */}
        <div
          ref={leftRef}
          className="relative flex flex-col justify-center px-6 sm:px-10 lg:px-16 py-14 lg:py-24"
          style={{ background: 'linear-gradient(145deg, #1A2530 0%, #243040 100%)' }}
        >
          <div className="blob-organic glow-pulse absolute top-0 right-0 w-72 h-72 pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(245,184,0,0.10) 0%, transparent 70%)' }}></div>

          <div data-reveal="fade" className="flex items-center gap-4 mb-8">
            <div className="h-px w-10" style={{ background: '#F5B800' }}></div>
            <span className="text-xs font-bold uppercase tracking-[0.2em]" style={{ color: '#F5B800' }}>Următorul pas</span>
          </div>

          <h2 data-reveal="up" data-delay="100" className="text-white font-extrabold leading-tight mb-6" style={{ fontSize: 'clamp(32px, 3.5vw, 46px)' }}>
            Vino să descoperi{' '}
            <span style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic', color: '#F5B800' }}>Sunnyville</span>
            {' '}în realitate
          </h2>

          <p data-reveal="up" data-delay="200" className="leading-relaxed mb-10" style={{ color: 'rgba(255,255,255,0.62)', fontSize: '17px', lineHeight: 1.8, maxWidth: '480px' }}>
            Programează o vizită și vezi spațiul, atmosfera și mediul în care copilul tău poate crește frumos, cu grijă și experiențe potrivite vârstei lui.
          </p>

          <div data-reveal="up" data-delay="300" className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-8 lg:mb-12">
            <button
              onClick={handleNav}
              className="inline-flex items-center justify-center gap-3 px-6 sm:px-8 py-3.5 sm:py-4 rounded-full font-bold text-sm sm:text-base cursor-pointer card-lift whitespace-nowrap"
              style={{ background: 'linear-gradient(135deg, #F5B800 0%, #E8A800 100%)', color: '#1A2530', boxShadow: '0 8px 32px rgba(245,184,0,0.35)' }}
            >
              <i className="ri-calendar-check-line text-lg"></i>
              Programează o vizită
            </button>
            <a
              href="tel:+40721868825"
              className="inline-flex items-center justify-center gap-3 px-6 sm:px-8 py-3.5 sm:py-4 rounded-full font-bold text-sm sm:text-base cursor-pointer transition-all duration-300 hover:bg-white/12 whitespace-nowrap"
              style={{ border: '1.5px solid rgba(255,255,255,0.22)', color: 'rgba(255,255,255,0.85)' }}
            >
              <i className="ri-phone-line text-lg"></i>
              0721 868 825
            </a>
          </div>

          <div data-reveal="up" data-delay="400" className="flex flex-wrap gap-5">
            {['Vizita este gratuită', 'Fără angajamente', 'Vino cu copilul'].map((t) => (
              <div key={t} className="flex items-center gap-2">
                <div className="w-5 h-5 flex items-center justify-center rounded-full flex-shrink-0" style={{ background: 'rgba(245,184,0,0.20)' }}>
                  <i className="ri-check-line text-xs" style={{ color: '#F5B800' }}></i>
                </div>
                <span className="text-sm font-semibold" style={{ color: 'rgba(255,255,255,0.60)' }}>{t}</span>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT — image */}
        <div ref={rightRef} className="relative hidden lg:block" data-reveal="right">
          <img
            src="/images/cta-split-001.webp"
            alt="Vino să descoperi Sunnyville"
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(26,37,48,0.35) 0%, transparent 60%)' }}></div>
          <div className="absolute bottom-10 right-10 left-10 bg-white/90 backdrop-blur-sm rounded-2xl p-6" style={{ boxShadow: '0 16px 48px rgba(26,37,48,0.15)' }}>
            <i className="ri-double-quotes-l text-2xl mb-2 block" style={{ color: '#F5B800' }}></i>
            <p className="font-semibold text-gray-800" style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic', fontSize: '16px', lineHeight: 1.6 }}>
              Fiecare vizită este o poveste nouă care începe cu un zâmbet.
            </p>
            <p className="text-gray-400 text-xs mt-2 font-semibold uppercase tracking-wider">Sunnyville Kindergarten</p>
          </div>
        </div>
      </div>
    </section>
  );
}
