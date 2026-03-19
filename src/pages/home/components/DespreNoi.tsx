import { useScrollReveal } from '../../../hooks/useScrollReveal';

export default function DespreNoi() {
  const sectionRef = useScrollReveal<HTMLElement>();

  return (
    <section
      id="despre-noi"
      ref={sectionRef}
      className="relative py-32 overflow-hidden"
      style={{ background: '#FEFCF7', fontFamily: "'Nunito', sans-serif" }}
    >
      {/* Organic blob — background depth */}
      <div
        className="blob-organic glow-pulse-slow absolute pointer-events-none"
        style={{ width: '500px', height: '500px', top: '-80px', right: '-120px', background: 'radial-gradient(circle, rgba(245,184,0,0.07) 0%, transparent 70%)' }}
      ></div>
      <div
        className="blob-organic-alt glow-pulse-slow absolute pointer-events-none"
        style={{ width: '360px', height: '360px', bottom: '-60px', left: '-80px', background: 'radial-gradient(circle, rgba(232,134,106,0.06) 0%, transparent 70%)' }}
      ></div>

      <div className="section-number right-12 top-16" style={{ color: '#F5B800' }}>01</div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">

          {/* Left — image section */}
          <div className="lg:col-span-5">

            {/* MOBILE: simple stacked layout */}
            <div className="block lg:hidden mb-6">
              <div
                data-reveal="left"
                className="relative rounded-3xl overflow-hidden img-zoom"
                style={{ height: '260px', boxShadow: '0 16px 48px rgba(26,37,48,0.12)' }}
              >
                <img
                  src="/images/despre-main-001.webp"
                  alt="Interiorul Sunnyville Kindergarten"
                  className="w-full h-full object-cover object-top"
                  loading="lazy"
                />
                <div className="absolute inset-0 rounded-3xl" style={{ background: 'linear-gradient(to bottom, transparent 55%, rgba(26,37,48,0.22) 100%)' }}></div>
              </div>
              <div
                data-reveal="scale"
                data-delay="200"
                className="mt-4 inline-flex items-center gap-3 bg-white rounded-2xl px-5 py-3"
                style={{ boxShadow: '0 8px 24px rgba(26,37,48,0.10)' }}
              >
                <div className="w-8 h-8 flex items-center justify-center rounded-xl flex-shrink-0" style={{ background: '#FFF0A8' }}>
                  <i className="ri-map-pin-fill text-sm" style={{ color: '#F5B800' }}></i>
                </div>
                <div>
                  <p className="font-extrabold text-gray-900 text-sm leading-tight">Str. Vitejilor nr. 2A</p>
                  <p className="text-gray-400 text-xs">Sector 3, București</p>
                </div>
              </div>
            </div>

            {/* DESKTOP: absolute collage */}
            <div className="hidden lg:block relative" style={{ minHeight: '580px' }}>
              {/* Main image */}
              <div
                data-reveal="left"
                className="absolute top-0 left-0 right-12 rounded-3xl img-zoom"
                style={{ height: '420px', boxShadow: '0 32px 100px rgba(26,37,48,0.16)' }}
              >
                <img
                  src="/images/despre-main-001.webp"
                  alt="Interiorul Sunnyville Kindergarten"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 rounded-3xl" style={{ background: 'linear-gradient(to bottom, transparent 55%, rgba(26,37,48,0.22) 100%)' }}></div>
              </div>

              {/* Secondary overlapping image */}
              <div
                data-reveal="scale"
                data-delay="300"
                className="absolute overflow-hidden rounded-2xl img-zoom"
                style={{ bottom: '20px', right: 0, width: '200px', height: '260px', boxShadow: '0 20px 60px rgba(26,37,48,0.22)', border: '4px solid #FEFCF7' }}
              >
                <img
                  src="/images/despre-small-001.webp"
                  alt="Copii care învață prin joc"
                  className="w-full h-full object-cover object-top"
                />
              </div>

              {/* Floating address badge */}
              <div
                data-reveal="scale"
                data-delay="500"
                className="float-b absolute -bottom-2 left-8 bg-white rounded-2xl px-5 py-4 flex items-center gap-3 z-10"
                style={{ boxShadow: '0 16px 48px rgba(26,37,48,0.13)' }}
              >
                <div className="w-10 h-10 flex items-center justify-center rounded-xl flex-shrink-0" style={{ background: '#FFF0A8' }}>
                  <i className="ri-map-pin-fill text-base" style={{ color: '#F5B800' }}></i>
                </div>
                <div>
                  <p className="font-extrabold text-gray-900 text-sm leading-tight">Str. Vitejilor nr. 2A</p>
                  <p className="text-gray-400 text-xs">Sector 3, București</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right — Editorial text with stagger */}
          <div className="lg:col-span-7 lg:pl-8">
            <div data-reveal="fade" className="flex items-center gap-4 mb-6">
              <div className="w-10 h-10 flex items-center justify-center rounded-full border" style={{ borderColor: '#F5B800', color: '#F5B800' }}>
                <span className="font-bold text-sm" style={{ fontFamily: "'Playfair Display', serif" }}>01</span>
              </div>
              <span className="text-xs font-bold uppercase tracking-[0.2em]" style={{ color: '#F5B800' }}>Cine suntem</span>
            </div>

            <h4 data-reveal="up" data-delay="80" className="mb-8 leading-tight" style={{ fontSize: 'clamp(36px, 4vw, 50px)' }}>
              <a href="#despre-noi" className="block">
                <span className="font-extrabold" style={{ color: '#1A2530' }}>Despre </span>
                <span style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic', color: '#F5B800', fontWeight: 700 }}>Sunnyville</span>
              </a>
            </h4>

            <div data-reveal="up" data-delay="160" className="relative pl-6 mb-8" style={{ borderLeft: '3px solid #F5B800' }}>
              <p className="font-semibold leading-relaxed" style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic', color: '#4A5568', fontSize: '19px', lineHeight: 1.7 }}>
                Un spațiu creat pentru familiile care își doresc mai mult decât un simplu loc de supraveghere.
              </p>
            </div>

            <p data-reveal="up" data-delay="240" className="text-gray-600 leading-relaxed mb-6" style={{ fontSize: '16px', lineHeight: 1.85 }}>
              <strong style={{ color: '#1A2530' }}>Sunnyville Kindergarten este o grădiniță privată din Sectorul 3</strong>, creată pentru familiile care
              își doresc mai mult decât un simplu loc de supraveghere. Ne dorim ca fiecare
              copil să fie primit cu grijă, să se simtă în siguranță și să crească într-un mediu cald, atent și activ.
            </p>

            <p data-reveal="up" data-delay="320" className="text-gray-600 leading-relaxed mb-10" style={{ fontSize: '16px', lineHeight: 1.85 }}>
              Credem că <strong style={{ color: '#1A2530' }}>învățarea reală vine prin experiență</strong>, joc, interacțiune și ritmul firesc
              al fiecărui copil. De aceea, construim zi de zi un spațiu în care dezvoltarea
              emoțională, socială și educațională merge împreună.
            </p>

            <div data-reveal="up" data-delay="420" className="flex flex-wrap gap-3">
              {[
                { icon: 'ri-emotion-happy-line', label: 'Copil fericit', color: '#F5B800' },
                { icon: 'ri-team-line', label: 'Personal dedicat', color: '#7AAB6E' },
                { icon: 'ri-home-heart-line', label: 'Atmosferă familială', color: '#E8866A' },
                { icon: 'ri-seedling-line', label: 'Creștere armonioasă', color: '#87B5C8' },
              ].map((v) => (
                <div
                  key={v.label}
                  className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full transition-all duration-300 hover:-translate-y-0.5 hover:shadow-sm"
                  style={{ background: `${v.color}15`, border: `1.5px solid ${v.color}30` }}
                >
                  <div className="w-5 h-5 flex items-center justify-center flex-shrink-0">
                    <i className={`${v.icon} text-xs`} style={{ color: v.color }}></i>
                  </div>
                  <span className="text-sm font-bold" style={{ color: '#1A2530' }}>{v.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
