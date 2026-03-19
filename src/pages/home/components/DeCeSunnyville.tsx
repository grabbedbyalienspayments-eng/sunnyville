import { useScrollReveal } from '../../../hooks/useScrollReveal';

const benefits = [
  { icon: 'ri-hand-heart-line', title: 'Integrare blândă în colectiv', desc: 'Fiecare copil este primit cu răbdare și sprijinit pas cu pas în acomodarea cu noul mediu.', accent: '#F5B800' },
  { icon: 'ri-shield-check-line', title: 'Mediu cald, sigur și atent', desc: 'Un spațiu gândit cu grijă, în care siguranța fizică și emoțională a copilului este prioritară.', accent: '#7AAB6E' },
  { icon: 'ri-message-3-line', title: 'Comunicare apropiată cu părinții', desc: 'Părinții sunt parteneri – suntem mereu disponibili pentru dialog, feedback și clarificări.', accent: '#87B5C8' },
  { icon: 'ri-gamepad-line', title: 'Activități variate, adaptate copiilor', desc: 'Joc, creativitate, mișcare și explorare – toate adaptate vârstei și nevoilor fiecărui copil.', accent: '#E8866A' },
  { icon: 'ri-user-heart-line', title: 'Personal implicat în fiecare copil', desc: 'Educatorii noștri observă, susțin și se adaptează la ritmul și personalitatea fiecărui copil.', accent: '#F5B800' },
  { icon: 'ri-home-smile-line', title: 'Spațiu prietenos și familial', desc: 'O atmosferă caldă, organizată, în care copilul se simte ca acasă și se bucură de fiecare zi.', accent: '#7AAB6E' },
];

export default function DeCeSunnyville() {
  const headerRef = useScrollReveal<HTMLDivElement>();
  const featRef = useScrollReveal<HTMLDivElement>({ threshold: 0.10 });
  const listRef = useScrollReveal<HTMLDivElement>({ threshold: 0.06 });
  const bottomRef = useScrollReveal<HTMLDivElement>();

  return (
    <section
      id="de-ce-sunnyville"
      className="relative py-32 overflow-hidden section-arc"
      style={{ background: 'linear-gradient(160deg, #1A2530 0%, #2C3A4A 50%, #1E2E3A 100%)', fontFamily: "'Nunito', sans-serif" }}
    >
      {/* Glow blobs */}
      <div className="blob-organic glow-pulse absolute -top-20 left-1/3 w-96 h-96 pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(245,184,0,0.10) 0%, transparent 70%)' }}></div>
      <div className="blob-organic-alt absolute bottom-0 right-0 w-72 h-72 pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(232,134,106,0.08) 0%, transparent 70%)' }}></div>

      <div className="section-number right-10 top-10" style={{ color: '#FFFFFF' }}>02</div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Header */}
        <div ref={headerRef} className="grid lg:grid-cols-12 gap-8 mb-16 items-end">
          <div className="lg:col-span-7">
            <div data-reveal="fade" className="flex items-center gap-4 mb-6">
              <div className="h-px flex-1 max-w-[40px]" style={{ background: '#F5B800' }}></div>
              <span className="text-xs font-bold uppercase tracking-[0.2em]" style={{ color: '#F5B800' }}>Motivele care contează</span>
            </div>
            <h4 data-reveal="up" data-delay="100">
              <a href="#de-ce-sunnyville" className="block leading-tight" style={{ fontSize: 'clamp(36px, 4.2vw, 52px)' }}>
                <span className="font-extrabold text-white">De ce aleg părinții </span>
                <span style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic', color: '#F5B800', fontWeight: 700 }}>Sunnyville</span>
              </a>
            </h4>
          </div>
          <div className="lg:col-span-5">
            <p data-reveal="right" data-delay="200" className="text-white/60 leading-relaxed" style={{ fontSize: '16px', lineHeight: 1.8 }}>
              Părinții ne aleg atunci când caută un loc în care copilul lor este{' '}
              <span className="text-white/85 font-semibold">văzut, ascultat și sprijinit cu atenție</span>, nu doar supravegheat.
            </p>
          </div>
        </div>

        {/* Asymmetric layout */}
        <div className="grid lg:grid-cols-12 gap-6 mb-12">

          {/* Large feature card */}
          <div ref={featRef} className="lg:col-span-5">
            <div
              data-reveal="left"
              className="relative h-full rounded-3xl overflow-hidden flex flex-col justify-between"
              style={{ background: 'linear-gradient(145deg, rgba(245,184,0,0.15) 0%, rgba(245,184,0,0.05) 100%)', border: '1px solid rgba(245,184,0,0.25)', minHeight: '420px' }}
            >
              {/* Decorative blobs */}
              <div className="absolute -top-10 -left-10 w-48 h-48 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(245,184,0,0.12) 0%, transparent 70%)' }}></div>
              <div className="absolute -bottom-10 -right-10 w-56 h-56 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(232,134,106,0.10) 0%, transparent 70%)' }}></div>

              {/* Icon centrat - design premium */}
              <div className="flex-1 flex items-center justify-center pt-10 pb-4">
                <div className="relative flex items-center justify-center">
                  {/* Ring extern */}
                  <div
                    className="absolute rounded-full"
                    style={{
                      width: '180px', height: '180px',
                      border: '1px solid rgba(245,184,0,0.15)',
                      animation: 'float-a 6s ease-in-out infinite',
                    }}
                  ></div>
                  {/* Ring mijloc */}
                  <div
                    className="absolute rounded-full"
                    style={{
                      width: '136px', height: '136px',
                      border: '1.5px solid rgba(245,184,0,0.25)',
                      animation: 'float-b 5s ease-in-out infinite',
                    }}
                  ></div>
                  {/* Cercul principal */}
                  <div
                    className="relative flex items-center justify-center rounded-full"
                    style={{
                      width: '96px', height: '96px',
                      background: 'linear-gradient(135deg, rgba(245,184,0,0.30) 0%, rgba(245,184,0,0.15) 100%)',
                      border: '2px solid rgba(245,184,0,0.45)',
                      boxShadow: '0 0 40px rgba(245,184,0,0.20), inset 0 1px 0 rgba(255,255,255,0.15)',
                    }}
                  >
                    <i className="ri-hand-heart-line" style={{ fontSize: '44px', color: '#F5B800' }}></i>
                  </div>
                </div>
              </div>

              {/* Text */}
              <div className="px-10 pb-10">
                <h3 className="font-extrabold text-white mb-3 leading-tight text-center" style={{ fontSize: '24px' }}>
                  Integrare blândă<br />în colectiv
                </h3>
                <p className="text-white/65 leading-relaxed text-center" style={{ fontSize: '14.5px', lineHeight: 1.8 }}>
                  Fiecare copil este primit cu răbdare și sprijinit pas cu pas în acomodarea cu noul mediu. Credem în tranziția naturală, fără grabă artificială.
                </p>
              </div>
            </div>
          </div>

          {/* Stacked benefits */}
          <div ref={listRef} className="lg:col-span-7 flex flex-col gap-4">
            {benefits.slice(1).map((b, idx) => (
              <div
                key={b.title}
                data-reveal="right"
                data-delay={String(idx * 80)}
                className="flex items-start gap-5 px-7 py-5 rounded-2xl group transition-all duration-500 hover:translate-x-2"
                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
              >
                <div
                  className="w-11 h-11 flex items-center justify-center rounded-xl flex-shrink-0 transition-all duration-400 group-hover:scale-110"
                  style={{ background: `${b.accent}20`, border: `1px solid ${b.accent}30` }}
                >
                  <i className={`${b.icon} text-lg`} style={{ color: b.accent }}></i>
                </div>
                <div>
                  <h3 className="font-extrabold text-white mb-1 leading-snug" style={{ fontSize: '16px' }}>{b.title}</h3>
                  <p className="text-white/55 leading-relaxed" style={{ fontSize: '14px', lineHeight: 1.7 }}>{b.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Support paragraph */}
        <div ref={bottomRef}>
          <div
            data-reveal="up"
            className="relative rounded-3xl px-10 py-8 overflow-hidden"
            style={{ background: 'rgba(245,184,0,0.08)', border: '1px solid rgba(245,184,0,0.20)' }}
          >
            <div className="absolute left-0 top-0 bottom-0 w-1 rounded-l-3xl" style={{ background: 'linear-gradient(to bottom, #F5B800, #E8866A)' }}></div>
            <p className="text-white/75 leading-relaxed" style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic', fontSize: '18px', lineHeight: 1.85, maxWidth: '800px' }}>
              La Sunnyville, contează nu doar ce face copilul într-o zi, ci și{' '}
              <span className="text-white font-semibold not-italic" style={{ fontFamily: "'Nunito', sans-serif" }}>cum se simte</span>.
              Punem accent pe acomodare, relație, ritm echilibrat și experiențe care îl ajută să crească frumos.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
