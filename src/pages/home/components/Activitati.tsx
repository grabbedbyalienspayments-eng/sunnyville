import { useScrollReveal } from '../../../hooks/useScrollReveal';

const activities = [
  { icon: 'ri-translate-2', title: 'Limbi străine', desc: 'Activități distractive care introduc copiii în lumea limbilor prin joc, cântece și interacțiuni naturale.', img: '/images/act-limbi-001.webp', accent: '#F5B800', size: 'large' },
  { icon: 'ri-palette-line', title: 'Activități artistice și creative', desc: 'Desen, pictură, colaj, modelaj — spațiu pentru imaginație și exprimare liberă.', img: '/images/act-arta-001.webp', accent: '#E8866A', size: 'small' },
  { icon: 'ri-music-2-line', title: 'Dans și mișcare', desc: 'Ritm, energie și bucurie prin dans și mișcare.', img: '/images/act-dans-001.webp', accent: '#D4A017', size: 'small' },
  { icon: 'ri-puzzle-line', title: 'Jocuri educative', desc: 'Jocuri structurate care dezvoltă gândirea logică și concentrarea.', img: '/images/act-jocuri-001.webp', accent: '#7AAB6E', size: 'medium' },
  { icon: 'ri-seedling-line', title: 'Activități practice', desc: 'Copiii învață prin acțiune — gătit simplu, grădinărit, activități adaptate vârstei.', img: '/images/act-practice-001.webp', accent: '#5C9E89', size: 'medium' },
  { icon: 'ri-heart-line', title: 'Dezvoltare personală', desc: 'Activități care cultivă emoțiile, empatia și abilitățile sociale.', img: '/images/act-dez-001.webp', accent: '#E06B8B', size: 'medium' },
  { icon: 'ri-compass-discover-line', title: 'Explorare și descoperire', desc: 'Experimente simple și activități senzoriale ce stimulează curiozitatea.', img: '/images/act-exp-001.webp', accent: '#7A6FC8', size: 'large' },
  { icon: 'ri-star-line', title: 'Activități opționale variate', desc: 'Activități suplimentare adaptate intereselor fiecărui copil.', accent: '#F5B800', size: 'noimg' },
];

export default function Activitati() {
  const headerRef = useScrollReveal<HTMLDivElement>();
  const row1Ref = useScrollReveal<HTMLDivElement>({ threshold: 0.06 });
  const row2Ref = useScrollReveal<HTMLDivElement>({ threshold: 0.06 });
  const row3Ref = useScrollReveal<HTMLDivElement>({ threshold: 0.06 });
  const footerRef = useScrollReveal<HTMLDivElement>();

  const handleNav = () => {
    const el = document.querySelector('#contact');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const large = activities.filter((a) => a.size === 'large');
  const small = activities.filter((a) => a.size === 'small');
  const medium = activities.filter((a) => a.size === 'medium');
  const noimg = activities.filter((a) => a.size === 'noimg');

  return (
    <section id="activitati" className="relative py-32 overflow-hidden" style={{ background: '#FEFCF7', fontFamily: "'Nunito', sans-serif" }}>
      <div className="blob-organic absolute -top-20 right-0 w-80 h-80 pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(245,184,0,0.06) 0%, transparent 70%)' }}></div>
      <div className="section-number right-10 top-10" style={{ color: '#F5B800' }}>05</div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        <div ref={headerRef} className="grid lg:grid-cols-12 gap-8 mb-16 items-end">
          <div className="lg:col-span-7">
            <div data-reveal="fade" className="flex items-center gap-4 mb-6">
              <div className="h-px flex-1 max-w-[40px]" style={{ background: '#F5B800' }}></div>
              <span className="text-xs font-bold uppercase tracking-[0.2em]" style={{ color: '#F5B800' }}>Experiențe zilnice</span>
            </div>
            <h4 data-reveal="up" data-delay="80">
              <a href="#activitati" className="block leading-tight" style={{ fontSize: 'clamp(32px, 3.8vw, 48px)' }}>
                <span className="font-extrabold" style={{ color: '#1A2530' }}>Activități care transformă </span>
                <span style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic', color: '#F5B800', fontWeight: 700 }}>fiecare zi</span>
                <span className="font-extrabold" style={{ color: '#1A2530' }}> într-o experiență</span>
              </a>
            </h4>
          </div>
          <div className="lg:col-span-5">
            <p data-reveal="right" data-delay="180" className="text-gray-500 leading-relaxed" style={{ fontSize: '16px', lineHeight: 1.8 }}>
              La Sunnyville, copiii participă la activități care susțin <strong style={{ color: '#1A2530' }}>dezvoltarea completă</strong> și fac din fiecare zi mai mult decât o rutină.
            </p>
          </div>
        </div>

        {/* Mosaic */}
        <div className="flex flex-col gap-5 mb-10">
          {/* Row 1 */}
          <div ref={row1Ref} className="grid grid-cols-12 gap-5">
            <div data-reveal="left" className="col-span-12 md:col-span-7 relative overflow-hidden rounded-3xl group img-zoom" style={{ height: '320px' }}>
              <img src={large[0].img} alt={large[0].title} loading="lazy" className="absolute inset-0 w-full h-full object-cover object-top" />
              <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(26,37,48,0.82) 0%, rgba(26,37,48,0.10) 55%)' }}></div>
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-3" style={{ background: `${large[0].accent}30`, border: `1px solid ${large[0].accent}50` }}>
                  <i className={`${large[0].icon} text-xs`} style={{ color: large[0].accent }}></i>
                  <span className="text-xs font-bold" style={{ color: large[0].accent }}>Activitate</span>
                </div>
                <h3 className="font-extrabold text-white mb-2" style={{ fontSize: '22px' }}>{large[0].title}</h3>
                <p className="text-white/70 text-sm leading-relaxed" style={{ maxWidth: '380px' }}>{large[0].desc}</p>
              </div>
            </div>
            <div className="col-span-12 md:col-span-5 flex flex-col gap-5">
              {small.map((act, idx) => (
                <div key={act.title} data-reveal="right" data-delay={String(idx * 100)} className="relative overflow-hidden rounded-3xl group img-zoom flex-1" style={{ height: '148px' }}>
                  {act.img && <img src={act.img} alt={act.title} loading="lazy" className="absolute inset-0 w-full h-full object-cover object-top" />}
                  <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(26,37,48,0.78) 0%, rgba(26,37,48,0.28) 100%)' }}></div>
                  <div className="absolute inset-0 p-6 flex items-center gap-4">
                    <div className="w-11 h-11 flex items-center justify-center rounded-xl flex-shrink-0" style={{ background: `${act.accent}30` }}>
                      <i className={`${act.icon} text-lg`} style={{ color: act.accent }}></i>
                    </div>
                    <div>
                      <h3 className="font-extrabold text-white mb-1" style={{ fontSize: '16px' }}>{act.title}</h3>
                      <p className="text-white/65 text-xs leading-relaxed">{act.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Row 2 */}
          <div ref={row2Ref} className="grid grid-cols-12 gap-5">
            {medium.map((act, idx) => (
              <div key={act.title} data-reveal="up" data-delay={String(idx * 100)} className="col-span-12 md:col-span-4 relative overflow-hidden rounded-3xl group img-zoom" style={{ height: '240px' }}>
                {act.img && <img src={act.img} alt={act.title} loading="lazy" className="absolute inset-0 w-full h-full object-cover object-top" />}
                <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(26,37,48,0.85) 0%, transparent 55%)' }}></div>
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 flex items-center justify-center rounded-lg" style={{ background: `${act.accent}30` }}>
                      <i className={`${act.icon} text-sm`} style={{ color: act.accent }}></i>
                    </div>
                    <h3 className="font-extrabold text-white" style={{ fontSize: '15px' }}>{act.title}</h3>
                  </div>
                  <p className="text-white/65 text-xs leading-relaxed">{act.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Row 3 */}
          <div ref={row3Ref} className="grid grid-cols-12 gap-5">
            <div data-reveal="left" className="col-span-12 md:col-span-8 relative overflow-hidden rounded-3xl group img-zoom" style={{ height: '280px' }}>
              <img src={large[1].img} alt={large[1].title} loading="lazy" className="absolute inset-0 w-full h-full object-cover object-top" />
              <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(26,37,48,0.80) 0%, rgba(26,37,48,0.20) 65%)' }}></div>
              <div className="absolute inset-0 p-8 flex items-end">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-3" style={{ background: `${large[1].accent}30`, border: `1px solid ${large[1].accent}50` }}>
                    <i className={`${large[1].icon} text-xs`} style={{ color: large[1].accent }}></i>
                    <span className="text-xs font-bold" style={{ color: large[1].accent }}>Activitate</span>
                  </div>
                  <h3 className="font-extrabold text-white mb-2" style={{ fontSize: '22px' }}>{large[1].title}</h3>
                  <p className="text-white/70 text-sm" style={{ maxWidth: '380px' }}>{large[1].desc}</p>
                </div>
              </div>
            </div>
            {noimg.map((act) => (
              <div key={act.title} data-reveal="right" data-delay="150" className="col-span-12 md:col-span-4 relative rounded-3xl flex flex-col justify-between p-8" style={{ background: 'linear-gradient(145deg, #FFF0A8, #FFF8DC)', border: '1.5px solid rgba(245,184,0,0.30)', minHeight: '280px' }}>
                <div className="w-14 h-14 flex items-center justify-center rounded-2xl" style={{ background: 'rgba(245,184,0,0.20)' }}>
                  <i className={`${act.icon} text-2xl`} style={{ color: '#F5B800' }}></i>
                </div>
                <div>
                  <h3 className="font-extrabold mb-3 leading-snug" style={{ color: '#1A2530', fontSize: '20px' }}>{act.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{act.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div ref={footerRef} className="flex flex-col md:flex-row items-center justify-between gap-6 pt-8" style={{ borderTop: '1px solid rgba(26,37,48,0.08)' }}>
          <p data-reveal="left" className="text-gray-400 italic text-sm max-w-xl" style={{ lineHeight: 1.7 }}>
            Structura exactă a activităților poate varia, dar direcția rămâne aceeași:{' '}
            <span className="not-italic font-semibold" style={{ color: '#F5B800' }}>învățare prin experiență</span>, implicare și ritm potrivit copilului.
          </p>
          <div data-reveal="right">
            <button onClick={handleNav} className="inline-flex items-center gap-2 font-bold cursor-pointer transition-all duration-300 hover:gap-3 group whitespace-nowrap flex-shrink-0" style={{ color: '#F5B800', fontSize: '16px' }}>
              Programează o vizită
              <i className="ri-arrow-right-line transition-transform duration-300 group-hover:translate-x-1"></i>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
