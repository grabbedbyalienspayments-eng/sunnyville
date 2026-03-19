import { useScrollReveal } from '../../../hooks/useScrollReveal';

const reviews = [
  { name: 'Andreea M.', initials: 'AM', since: 'Mamă, copil de 4 ani', accent: '#F5B800', text: 'Adaptarea a mers mai ușor decât mă așteptam. Personalul a fost extrem de răbdător și atent, iar fetița mea s-a simțit în siguranță de la primele zile. Comunicarea cu educatoarele este directă și caldă — apreciez că știu mereu ce face copilul meu.', featured: true },
  { name: 'Mihai și Cristina T.', initials: 'CT', since: 'Părinți, copil de 3 ani', accent: '#E8866A', text: 'Înainte să alegem Sunnyville, am vizitat mai multe grădinițe. Atmosfera de aici a fost cu totul altfel — caldă, organizată, fără graba aceea artificială. Băiatul nostru s-a integrat în colectiv mai repede decât ne imaginam.', featured: false },
  { name: 'Laura D.', initials: 'LD', since: 'Mamă, copil de 5 ani', accent: '#7AAB6E', text: 'Activitățile sunt variate și gândite cu adevărat pentru vârsta copilului. Nu este o grădiniță unde copiii stau și ascultă — participă, creează, explorează. Fiica mea vine acasă cu povești în fiecare zi.', featured: false },
  { name: 'Radu și Ana P.', initials: 'AP', since: 'Părinți, copil de 4 ani', accent: '#87B5C8', text: 'Apreciem enorm că echipa Sunnyville este atentă la detalii — de la rutina zilnică până la modul în care reacționează când copilul trece printr-o zi mai grea. Este un mediu în care copilul se simte văzut și înțeles.', featured: false },
  { name: 'Elena V.', initials: 'EV', since: 'Mamă, copil de 3 ani', accent: '#5C9E89', text: 'Grădinița aceasta ne-a depășit așteptările. Acomodarea a fost blândă, educatoarele sunt implicate și îl cunoasc pe copilul meu cu adevărat. Suntem recunoscătoare că am ales Sunnyville.', featured: false },
];

export default function Recenzii() {
  const headerRef = useScrollReveal<HTMLDivElement>();
  const featuredRef = useScrollReveal<HTMLDivElement>({ threshold: 0.08 });
  const gridRef = useScrollReveal<HTMLDivElement>({ threshold: 0.06 });
  const stripRef = useScrollReveal<HTMLDivElement>();

  return (
    <section
      id="recenzii"
      className="relative py-32 overflow-hidden section-arc-light"
      style={{ background: '#FFF8EE', fontFamily: "'Nunito', sans-serif" }}
    >
      {/* Decorative large quote */}
      <div className="absolute top-10 right-8 leading-none select-none pointer-events-none hidden lg:block" style={{ fontSize: '340px', color: '#F5B800', opacity: 0.05, fontFamily: "'Playfair Display', serif", lineHeight: 0.8 }}>&ldquo;</div>
      <div className="section-number right-12 top-16" style={{ color: '#F5B800' }}>07</div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Header */}
        <div ref={headerRef} className="grid lg:grid-cols-12 gap-8 mb-16 items-end">
          <div className="lg:col-span-7">
            <div data-reveal="fade" className="flex items-center gap-4 mb-6">
              <div className="h-px flex-1 max-w-[40px]" style={{ background: '#F5B800' }}></div>
              <span className="text-xs font-bold uppercase tracking-[0.2em]" style={{ color: '#F5B800' }}>Familii care ne-au ales</span>
            </div>
            <h4 data-reveal="up" data-delay="80">
              <a href="#recenzii" className="block leading-tight" style={{ fontSize: 'clamp(34px, 4vw, 50px)' }}>
                <span className="font-extrabold" style={{ color: '#1A2530' }}>Părinții ne recomandă </span>
                <span style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic', color: '#F5B800', fontWeight: 700 }}>cu încredere</span>
              </a>
            </h4>
          </div>
          <div className="lg:col-span-5">
            <p data-reveal="right" data-delay="180" className="text-gray-500 leading-relaxed" style={{ fontSize: '16px', lineHeight: 1.8 }}>
              Cea mai importantă validare vine de la <strong style={{ color: '#1A2530' }}>familiile care ne-au ales deja</strong>.
            </p>
          </div>
        </div>

        {/* Featured review */}
        <div ref={featuredRef} className="mb-6">
          <div
            data-reveal="scale"
            className="relative rounded-3xl overflow-hidden p-10 lg:p-14"
            style={{ background: 'linear-gradient(145deg, #1A2530 0%, #2C3A4A 100%)', boxShadow: '0 32px 100px rgba(26,37,48,0.18)' }}
          >
            <div className="absolute -top-16 -right-16 w-72 h-72 rounded-full pointer-events-none blob-organic glow-pulse-slow" style={{ background: 'radial-gradient(circle, rgba(245,184,0,0.12) 0%, transparent 70%)' }}></div>
            <div className="grid lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-9">
                <div className="flex gap-1.5 mb-6">
                  {[1,2,3,4,5].map((s) => <i key={s} className="ri-star-fill text-base" style={{ color: '#F5B800' }}></i>)}
                </div>
                <div className="font-extrabold leading-none mb-2" style={{ fontFamily: "'Playfair Display', serif", fontSize: '80px', color: '#F5B800', opacity: 0.6, lineHeight: 0.7 }}>&ldquo;</div>
                <p className="text-white leading-relaxed" style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic', fontSize: 'clamp(18px, 2.2vw, 24px)', lineHeight: 1.7 }}>
                  {reviews[0].text}
                </p>
              </div>
              <div className="lg:col-span-3 flex lg:flex-col items-center gap-5 lg:gap-4">
                <div className="w-20 h-20 flex items-center justify-center rounded-full text-2xl font-extrabold flex-shrink-0" style={{ background: 'rgba(245,184,0,0.18)', color: '#F5B800', border: '2px solid rgba(245,184,0,0.30)' }}>
                  {reviews[0].initials}
                </div>
                <div className="text-center">
                  <p className="font-extrabold text-white" style={{ fontSize: '18px' }}>{reviews[0].name}</p>
                  <p className="text-white/45 text-sm mt-1">{reviews[0].since}</p>
                  <div className="flex items-center justify-center gap-2 mt-4">
                    <i className="ri-google-fill text-base" style={{ color: 'rgba(255,255,255,0.30)' }}></i>
                    <span className="text-white/35 text-xs font-medium">Google</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4 remaining reviews */}
        <div ref={gridRef} className="grid md:grid-cols-2 gap-5">
          {reviews.slice(1).map((rev, idx) => (
            <div
              key={rev.name}
              data-reveal={idx % 2 === 0 ? 'left' : 'right'}
              data-delay={String(idx * 80)}
              className="relative rounded-2xl p-8 card-lift"
              style={{ background: '#FFFFFF', border: '1.5px solid rgba(26,37,48,0.07)', boxShadow: '0 4px 24px rgba(26,37,48,0.05)' }}
            >
              <div className="flex gap-1 mb-4">
                {[1,2,3,4,5].map((s) => <i key={s} className="ri-star-fill text-xs" style={{ color: '#F5B800' }}></i>)}
              </div>
              <div className="font-extrabold leading-none mb-2" style={{ fontFamily: "'Playfair Display', serif", fontSize: '48px', color: rev.accent, opacity: 0.5, lineHeight: 0.8 }}>&ldquo;</div>
              <p className="text-gray-600 leading-relaxed mb-6" style={{ fontSize: '15px', lineHeight: 1.8 }}>{rev.text}</p>
              <div className="flex items-center gap-3 pt-5" style={{ borderTop: '1px solid rgba(26,37,48,0.07)' }}>
                <div className="w-10 h-10 flex items-center justify-center rounded-full text-white text-sm font-extrabold flex-shrink-0" style={{ background: `linear-gradient(135deg, ${rev.accent}, ${rev.accent}99)` }}>
                  {rev.initials}
                </div>
                <div>
                  <p className="font-extrabold text-gray-900 text-sm">{rev.name}</p>
                  <p className="text-gray-400 text-xs">{rev.since}</p>
                </div>
                <div className="ml-auto"><i className="ri-google-fill text-sm" style={{ color: '#D0D0D0' }}></i></div>
              </div>
            </div>
          ))}
        </div>

        {/* Social proof strip */}
        <div ref={stripRef} className="mt-10 flex items-center justify-center gap-8">
          <div data-reveal="fade" className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <i className="ri-google-fill text-xl" style={{ color: 'rgba(26,37,48,0.22)' }}></i>
              <span className="text-gray-400 text-sm font-semibold">Recenzii reale de pe Google</span>
            </div>
            <div className="h-4 w-px bg-gray-200"></div>
            <div className="flex items-center gap-2">
              <div className="flex gap-0.5">{[1,2,3,4,5].map((s) => <i key={s} className="ri-star-fill text-sm" style={{ color: '#F5B800' }}></i>)}</div>
              <span className="text-gray-500 text-sm font-bold ml-1">5.0</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
