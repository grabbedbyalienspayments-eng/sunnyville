import { useState } from 'react';
import { useScrollReveal } from '../../../hooks/useScrollReveal';

const faqs = [
  {
    q: 'Ce program aveți?',
    a: 'Avem program scurt, 08:00 – 12:30, și program lung, 08:00 – 18:00, pentru familiile care au nevoie de flexibilitate și continuitate.',
  },
  {
    q: 'Cum este abordată acomodarea copilului?',
    a: 'Punem accent pe integrarea blândă în colectiv, într-un ritm atent și potrivit fiecărui copil.',
  },
  {
    q: 'Ce tip de activități aveți?',
    a: 'Copiii participă la activități educative, creative, practice și de mișcare, într-un cadru bazat pe experiență, joc și implicare.',
  },
  {
    q: 'Pot programa o vizită înainte de înscriere?',
    a: 'Da, încurajăm părinții să programeze o vizită pentru a vedea spațiul, atmosfera și modul în care lucrăm.',
  },
  {
    q: 'Cum comunicați cu părinții?',
    a: 'Ne dorim o relație apropiată și clară cu fiecare familie, bazată pe comunicare și încredere.',
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);
  const headerRef = useScrollReveal<HTMLDivElement>();
  const listRef = useScrollReveal<HTMLDivElement>({ threshold: 0.05 });

  return (
    <section
      id="faq"
      className="relative py-32 overflow-hidden"
      style={{ background: '#FEFCF7', fontFamily: "'Nunito', sans-serif" }}
    >
      <div className="section-number right-10 top-10" style={{ color: '#F5B800' }}>08</div>
      <div className="blob-organic-alt glow-pulse-slow absolute -top-20 -left-20 w-80 h-80 pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(245,184,0,0.07) 0%, transparent 70%)' }}></div>

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div ref={headerRef} className="mb-16">
          <div data-reveal="fade" className="flex items-center gap-4 mb-6">
            <div className="h-px w-10" style={{ background: '#F5B800' }}></div>
            <span className="text-xs font-bold uppercase tracking-[0.2em]" style={{ color: '#F5B800' }}>Întrebări frecvente</span>
          </div>
          <h4 data-reveal="up" data-delay="80">
            <a href="#faq" className="block leading-tight" style={{ fontSize: 'clamp(32px, 3.8vw, 46px)' }}>
              <span className="font-extrabold" style={{ color: '#1A2530' }}>Întrebări </span>
              <span style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic', color: '#F5B800', fontWeight: 700 }}>și răspunsuri</span>
            </a>
          </h4>
        </div>

        <div ref={listRef} className="flex flex-col gap-4">
          {faqs.map((faq, idx) => {
            const isOpen = open === idx;
            return (
              <div
                key={idx}
                data-reveal="up"
                data-delay={String(idx * 70)}
                className="overflow-hidden transition-all duration-300"
                style={{
                  borderRadius: '20px',
                  background: isOpen ? '#FFFFFF' : '#FEFCF7',
                  border: isOpen ? '1.5px solid rgba(245,184,0,0.35)' : '1.5px solid rgba(26,37,48,0.08)',
                  boxShadow: isOpen ? '0 8px 32px rgba(245,184,0,0.10)' : 'none',
                }}
              >
                <button
                  className="w-full flex items-center justify-between gap-6 px-8 py-6 text-left cursor-pointer"
                  onClick={() => setOpen(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center gap-4">
                    <span className="font-extrabold flex-shrink-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: '14px', color: isOpen ? '#F5B800' : 'rgba(26,37,48,0.22)', minWidth: '24px' }}>
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="font-bold leading-snug" style={{ fontSize: '16px', color: '#1A2530' }}>{faq.q}</span>
                  </div>
                  <div className="w-9 h-9 flex items-center justify-center rounded-full flex-shrink-0 transition-all duration-300" style={{ background: isOpen ? 'linear-gradient(135deg, #F5B800, #E8A800)' : 'rgba(245,184,0,0.10)', transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)' }}>
                    <i className="ri-add-line text-sm font-bold" style={{ color: isOpen ? '#1A2530' : '#F5B800' }}></i>
                  </div>
                </button>
                {isOpen && (
                  <div className="px-8 pb-7">
                    <div className="pl-10">
                      <p className="text-gray-500 leading-relaxed" style={{ fontSize: '15px', lineHeight: 1.8 }}>{faq.a}</p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
