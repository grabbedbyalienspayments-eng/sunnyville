import { useScrollReveal } from '../../../hooks/useScrollReveal';

export default function EducatieExperienta() {
  const sectionRef = useScrollReveal<HTMLElement>({ threshold: 0.08 });

  return (
    <section
      id="filosofie"
      ref={sectionRef}
      className="relative py-32 overflow-hidden section-arc-light"
      style={{ background: '#FEFCF7', fontFamily: "'Nunito', sans-serif" }}
    >
      <div className="blob-organic glow-pulse-slow absolute -bottom-20 left-1/4 w-80 h-80 pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(245,184,0,0.08) 0%, transparent 70%)' }}></div>

      <div className="section-number right-10 top-10" style={{ color: '#F5B800' }}>03</div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">

          {/* Left — image section */}
          <div className="lg:col-span-6">

            {/* MOBILE: simple stacked layout */}
            <div className="block lg:hidden mb-6">
              <div
                data-reveal="left"
                className="relative rounded-3xl overflow-hidden img-zoom"
                style={{ height: '260px', boxShadow: '0 16px 48px rgba(26,37,48,0.10)' }}
              >
                <img
                  src="/images/exp-main-001.webp"
                  alt="Copii implicați în activități creative la Sunnyville"
                  className="w-full h-full object-cover object-top"
                  loading="lazy"
                />
                <div className="absolute inset-0 rounded-3xl" style={{ background: 'linear-gradient(to bottom, transparent 55%, rgba(26,37,48,0.18) 100%)' }}></div>
              </div>
              <div
                data-reveal="scale"
                data-delay="200"
                className="mt-4 inline-flex items-center gap-3 px-5 py-3 rounded-2xl"
                style={{ background: 'linear-gradient(135deg, #1A2530, #2C3A4A)', boxShadow: '0 8px 24px rgba(26,37,48,0.20)' }}
              >
                <p className="font-bold text-white" style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic', fontSize: '15px' }}>
                  Learning is experience.
                </p>
              </div>
            </div>

            {/* DESKTOP: absolute collage */}
            <div className="hidden lg:block relative" style={{ minHeight: '580px' }}>
              {/* Main image */}
              <div
                data-reveal="left"
                className="absolute top-0 left-0 right-8 rounded-3xl img-zoom"
                style={{ height: '420px', boxShadow: '0 32px 100px rgba(26,37,48,0.13)' }}
              >
                <img
                  src="/images/exp-main-001.webp"
                  alt="Copii implicați în activități creative la Sunnyville"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 rounded-3xl" style={{ background: 'linear-gradient(to bottom, transparent 55%, rgba(26,37,48,0.18) 100%)' }}></div>
              </div>

              {/* Secondary overlapping image */}
              <div
                data-reveal="scale"
                data-delay="300"
                className="absolute overflow-hidden rounded-2xl img-zoom"
                style={{ bottom: '20px', right: 0, width: '220px', height: '240px', boxShadow: '0 24px 70px rgba(26,37,48,0.20)', border: '4px solid #FEFCF7' }}
              >
                <img
                  src="/images/exp-small-001.webp"
                  alt="Explorare activă"
                  className="w-full h-full object-cover object-top"
                />
              </div>

              {/* Floating motto badge */}
              <div
                data-reveal="scale"
                data-delay="550"
                className="float-b absolute -bottom-6 left-8 z-10"
              >
                <div className="px-6 py-4 rounded-2xl" style={{ background: 'linear-gradient(135deg, #1A2530, #2C3A4A)', boxShadow: '0 16px 48px rgba(26,37,48,0.28)' }}>
                  <p className="font-bold text-white" style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic', fontSize: '17px' }}>
                    Learning is experience.
                  </p>
                  <p className="text-white/40 text-xs mt-1 tracking-wide uppercase">Motto Sunnyville</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right — Storytelling */}
          <div className="lg:col-span-6">
            <div data-reveal="fade" className="flex items-center gap-4 mb-6">
              <div className="w-10 h-10 flex items-center justify-center rounded-full border" style={{ borderColor: '#F5B800', color: '#F5B800' }}>
                <span className="font-bold text-sm" style={{ fontFamily: "'Playfair Display', serif" }}>03</span>
              </div>
              <span className="text-xs font-bold uppercase tracking-[0.2em]" style={{ color: '#F5B800' }}>Filosofia noastră</span>
            </div>

            <h4 data-reveal="up" data-delay="80" className="mb-8">
              <a href="#filosofie" className="block leading-tight" style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic', fontWeight: 700, fontSize: 'clamp(40px, 4.5vw, 58px)', color: '#F5B800' }}>
                Learning is<br />experience.
              </a>
            </h4>

            <p data-reveal="up" data-delay="180" className="text-gray-600 leading-relaxed mb-6" style={{ fontSize: '16px', lineHeight: 1.85 }}>
              Credem că fiecare copil învață cel mai bine atunci când{' '}
              <strong style={{ color: '#1A2530' }}>participă, explorează, se joacă și descoperă activ</strong>.
              De aceea, activitățile noastre combină joaca, creativitatea, mișcarea și interacțiunea
              într-un mod natural și potrivit vârstei.
            </p>

            <p data-reveal="up" data-delay="260" className="text-gray-600 leading-relaxed mb-10" style={{ fontSize: '16px', lineHeight: 1.85 }}>
              Ne dorim ca fiecare zi să aducă experiențe care dezvoltă copilul emoțional, social
              și intelectual, într-un ritm blând și cu atenție reală la nevoile sale.
            </p>

            <div data-reveal="up" data-delay="360" className="flex flex-wrap gap-3">
              {[
                { icon: 'ri-brush-line', label: 'Creativitate & artă', bg: '#FFE8DE', color: '#E8866A' },
                { icon: 'ri-running-line', label: 'Mișcare & sport', bg: '#E4F0E0', color: '#7AAB6E' },
                { icon: 'ri-book-open-line', label: 'Povești & lectură', bg: '#FFF0A8', color: '#F5B800' },
                { icon: 'ri-music-line', label: 'Muzică & ritm', bg: '#D8EEF5', color: '#6AAECF' },
                { icon: 'ri-plant-line', label: 'Natură & explorare', bg: '#E4F0E0', color: '#7AAB6E' },
                { icon: 'ri-puzzle-line', label: 'Joc & logică', bg: '#FFE8DE', color: '#E8866A' },
              ].map((a) => (
                <div
                  key={a.label}
                  className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full transition-all duration-300 hover:-translate-y-1"
                  style={{ background: a.bg, border: `1.5px solid ${a.color}30` }}
                >
                  <div className="w-4 h-4 flex items-center justify-center flex-shrink-0">
                    <i className={`${a.icon} text-xs`} style={{ color: a.color }}></i>
                  </div>
                  <span className="text-sm font-bold whitespace-nowrap" style={{ color: '#1A2530' }}>{a.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
