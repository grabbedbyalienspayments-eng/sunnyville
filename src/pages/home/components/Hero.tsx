import { useEffect, useRef, useState } from 'react';

export default function Hero() {
  const imgRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Stagger text reveal on mount
    const t = setTimeout(() => setMounted(true), 100);

    // Parallax on scroll
    const handleScroll = () => {
      if (imgRef.current) {
        const y = window.scrollY * 0.28;
        imgRef.current.style.transform = `translateY(${y}px) scale(1.08)`;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      clearTimeout(t);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleNav = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="acasa"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ fontFamily: "'Nunito', sans-serif" }}
    >
      {/* Cinematic Background with slow zoom + parallax */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          ref={imgRef}
          className="absolute inset-0 hero-zoom-bg"
          style={{ willChange: 'transform', transformOrigin: 'center center' }}
        >
          <img
            src="/images/hero-premium-001.webp"
            alt="Sunnyville Kindergarten – Grădiniță privată București Sector 3"
            className="w-full h-full object-cover object-top"
          />
        </div>

        {/* Cinematic gradient — directional */}
        <div className="absolute inset-0" style={{ background: 'linear-gradient(110deg, rgba(16,24,32,0.88) 0%, rgba(16,24,32,0.62) 45%, rgba(16,24,32,0.18) 100%)' }}></div>

        {/* Warm bottom fade into next section */}
        <div className="absolute bottom-0 left-0 right-0 h-56" style={{ background: 'linear-gradient(to top, #FEFCF7 0%, transparent 100%)' }}></div>

        {/* Subtle grain */}
        <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.035'/%3E%3C/svg%3E\")", opacity: 0.5, mixBlendMode: 'overlay' }}></div>
      </div>

      {/* Main content grid */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-6 pt-24 sm:pt-28 lg:pt-36 pb-16 lg:pb-40">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">

          {/* Left — Staggered text reveal */}
          <div className="lg:col-span-7">

            {/* Overline */}
            <div
              className="inline-flex items-center gap-3 mb-6 lg:mb-8 transition-all duration-700"
              style={{ opacity: mounted ? 1 : 0, transform: mounted ? 'none' : 'translateY(24px)', transitionDelay: '100ms' }}
            >
              <div className="h-px w-8 lg:w-12" style={{ background: 'linear-gradient(to right, #F5B800, transparent)' }}></div>
              <span className="text-xs font-bold uppercase tracking-[0.18em] lg:tracking-[0.22em]" style={{ color: '#F5B800' }}>
                Grădiniță privată · Sector 3, București
              </span>
            </div>

            {/* Headline */}
            <h2
              className="font-extrabold mb-6 lg:mb-8"
              style={{
                opacity: mounted ? 1 : 0,
                transform: mounted ? 'none' : 'translateY(40px)',
                transitionDelay: '220ms',
                transition: 'opacity 1s cubic-bezier(0.16,1,0.3,1), transform 1s cubic-bezier(0.16,1,0.3,1)',
                overflow: 'visible',
              }}
            >
              {/* Rând 1 */}
              <span
                className="block text-white font-extrabold mb-2 lg:mb-3"
                style={{ fontSize: 'clamp(20px, 3vw, 38px)', lineHeight: 1.3, letterSpacing: '-0.01em' }}
              >
                Un loc unde
              </span>

              {/* Rând 2 */}
              <span
                className="shimmer-text block mb-3 lg:mb-5"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontStyle: 'italic',
                  fontWeight: 800,
                  fontSize: 'clamp(52px, 8.5vw, 104px)',
                  lineHeight: 1.1,
                  letterSpacing: '-0.02em',
                  overflow: 'visible',
                  display: 'block',
                  paddingBottom: '4px',
                }}
              >
                copilul tău
              </span>

              {/* Rând 3 */}
              <span
                className="block text-white font-extrabold mt-1 lg:mt-2"
                style={{ fontSize: 'clamp(18px, 2.8vw, 36px)', lineHeight: 1.3, letterSpacing: '-0.01em' }}
              >
                este în siguranță,{' '}
                <span style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic', fontWeight: 700 }}>
                  înțeles
                </span>
              </span>

              {/* Rând 4 */}
              <span
                className="block text-white font-extrabold mt-1 lg:mt-2"
                style={{ fontSize: 'clamp(18px, 2.8vw, 36px)', lineHeight: 1.3, letterSpacing: '-0.01em' }}
              >
                și sprijinit să crească
              </span>
            </h2>

            {/* Subheadline */}
            <p
              className="leading-relaxed mb-8 lg:mb-10 transition-all"
              style={{
                color: '#FFFFFF',
                fontSize: 'clamp(15px, 1.5vw, 17px)',
                maxWidth: '520px',
                lineHeight: 1.8,
                opacity: mounted ? 1 : 0,
                transform: mounted ? 'none' : 'translateY(32px)',
                transition: 'opacity 0.9s cubic-bezier(0.16,1,0.3,1), transform 0.9s cubic-bezier(0.16,1,0.3,1)',
                transitionDelay: '380ms',
                textShadow: '0 1px 8px rgba(0,0,0,0.35)',
              }}
            >
              La Sunnyville Kindergarten, învățarea vine prin experiență, joc și activități
              care susțin dezvoltarea emoțională, socială și intelectuală a copilului.
            </p>

            {/* CTA cluster */}
            <div
              className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 mb-8 lg:mb-12 transition-all"
              style={{
                opacity: mounted ? 1 : 0, transform: mounted ? 'none' : 'translateY(24px)',
                transition: 'opacity 0.9s cubic-bezier(0.16,1,0.3,1), transform 0.9s cubic-bezier(0.16,1,0.3,1)',
                transitionDelay: '500ms',
              }}
            >
              <button
                onClick={() => handleNav('#contact')}
                className="inline-flex items-center justify-center gap-3 px-6 sm:px-8 py-3.5 sm:py-4 rounded-full font-bold whitespace-nowrap cursor-pointer card-lift"
                style={{
                  background: 'linear-gradient(135deg, #F5B800 0%, #E8A800 100%)',
                  color: '#1A2530',
                  fontSize: 'clamp(14px, 1.2vw, 16px)',
                  boxShadow: '0 8px 40px rgba(245,184,0,0.50)',
                }}
              >
                <i className="ri-calendar-check-line text-lg"></i>
                Programează o vizită
              </button>
              <button
                onClick={() => handleNav('#activitati')}
                className="inline-flex items-center justify-center gap-3 px-6 sm:px-8 py-3.5 sm:py-4 rounded-full font-bold whitespace-nowrap cursor-pointer transition-all duration-300 hover:bg-white/15 group"
                style={{ border: '1.5px solid rgba(255,255,255,0.40)', color: 'rgba(255,255,255,0.90)', fontSize: 'clamp(14px, 1.2vw, 16px)', backdropFilter: 'blur(8px)', background: 'rgba(255,255,255,0.06)' }}
              >
                Descoperă activitățile
                <i className="ri-arrow-right-line transition-transform duration-300 group-hover:translate-x-1"></i>
              </button>
            </div>

            {/* Trust bullets */}
            <div
              className="flex flex-wrap gap-3 sm:gap-5 transition-all"
              style={{
                opacity: mounted ? 1 : 0, transform: mounted ? 'none' : 'translateY(16px)',
                transition: 'opacity 0.9s cubic-bezier(0.16,1,0.3,1), transform 0.9s cubic-bezier(0.16,1,0.3,1)',
                transitionDelay: '620ms',
              }}
            >
              {[
                { icon: 'ri-map-pin-2-line', text: 'Grădiniță privată în Sector 3' },
                { icon: 'ri-time-line', text: 'Program prelungit' },
                { icon: 'ri-heart-line', text: 'Mediu cald și atent' },
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-2">
                  <div className="w-6 h-6 flex items-center justify-center rounded-full flex-shrink-0" style={{ background: 'rgba(245,184,0,0.22)' }}>
                    <i className={`${item.icon} text-xs`} style={{ color: '#F5B800' }}></i>
                  </div>
                  <span className="text-white/80 text-xs sm:text-sm font-semibold">{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Floating trust badges */}
          <div className="lg:col-span-5 relative hidden lg:flex items-center justify-center" style={{ height: '440px' }}>
            {/* Organic blob glow */}
            <div
              className="absolute blob-organic glow-pulse-slow"
              style={{ width: '300px', height: '300px', background: 'radial-gradient(circle, rgba(245,184,0,0.12) 0%, transparent 70%)', top: '50%', left: '50%', transform: 'translate(-50%,-50%)' }}
            ></div>

            {/* Badge 1 */}
            <div
              className="float-a absolute top-6 left-10 bg-white rounded-2xl px-5 py-4 w-56"
              style={{ boxShadow: '0 20px 60px rgba(0,0,0,0.15)', opacity: mounted ? 1 : 0, transition: 'opacity 0.8s ease', transitionDelay: '900ms' }}
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-9 h-9 flex items-center justify-center rounded-xl" style={{ background: '#FFF0A8' }}>
                  <i className="ri-sun-fill text-base" style={{ color: '#F5B800' }}></i>
                </div>
                <p className="font-extrabold text-gray-900 text-sm">Program prelungit</p>
              </div>
              <p className="text-gray-400 text-xs leading-relaxed">08:00 – 18:00 · familii active</p>
            </div>

            {/* Badge 2 */}
            <div
              className="float-b absolute top-36 right-4 bg-white rounded-2xl px-5 py-4 w-52"
              style={{ boxShadow: '0 20px 60px rgba(0,0,0,0.15)', opacity: mounted ? 1 : 0, transition: 'opacity 0.8s ease', transitionDelay: '1050ms' }}
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-9 h-9 flex items-center justify-center rounded-xl" style={{ background: '#E8F4E8' }}>
                  <i className="ri-shield-check-line text-base" style={{ color: '#7AAB6E' }}></i>
                </div>
                <p className="font-extrabold text-gray-900 text-sm">Mediu sigur</p>
              </div>
              <p className="text-gray-400 text-xs">Integrare blândă și atentă</p>
            </div>

            {/* Badge 3 */}
            <div
              className="float-c absolute bottom-10 left-20 bg-white rounded-2xl px-5 py-4 w-54"
              style={{ boxShadow: '0 20px 60px rgba(0,0,0,0.15)', opacity: mounted ? 1 : 0, transition: 'opacity 0.8s ease', transitionDelay: '1200ms' }}
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-9 h-9 flex items-center justify-center rounded-xl" style={{ background: '#FFE8DE' }}>
                  <i className="ri-emotion-happy-line text-base" style={{ color: '#E8866A' }}></i>
                </div>
                <p className="font-extrabold text-gray-900 text-sm">Activități variate</p>
              </div>
              <p className="text-gray-400 text-xs">Joc, creativitate, explorare</p>
            </div>

            {/* Concentric circles */}
            {[240, 320, 400].map((size, i) => (
              <div
                key={size}
                className="absolute rounded-full pointer-events-none"
                style={{
                  width: size, height: size,
                  top: '50%', left: '50%',
                  transform: 'translate(-50%,-50%)',
                  border: `1px solid rgba(245,184,0,${0.18 - i * 0.05})`,
                }}
              ></div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2">
        <div className="w-6 h-10 rounded-full flex items-start justify-center pt-2" style={{ border: '1.5px solid rgba(255,255,255,0.30)' }}>
          <div className="w-1.5 h-2.5 rounded-full scroll-dot" style={{ background: '#F5B800' }}></div>
        </div>
      </div>
    </section>
  );
}
