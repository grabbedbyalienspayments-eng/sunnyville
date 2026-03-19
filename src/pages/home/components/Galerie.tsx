import { useState } from 'react';
import { useScrollReveal } from '../../../hooks/useScrollReveal';

const galleryImages = [
  { src: '/images/gal-cinema-001.webp', alt: 'Activități artistice – Sunnyville', caption: 'Activități artistice', col: 'col-span-8', h: '360px' },
  { src: '/images/gal-cinema-002.webp', alt: 'Joacă liberă – Sunnyville', caption: 'Joacă și bucurie', col: 'col-span-4', h: '360px' },
  { src: '/images/gal-cinema-003.webp', alt: 'Spațiu cald Sunnyville', caption: 'Spații prietenoase', col: 'col-span-4', h: '440px' },
  { src: '/images/gal-cinema-004.webp', alt: 'Colaborare la Sunnyville', caption: 'Jocuri educative', col: 'col-span-4', h: '440px' },
  { src: '/images/gal-cinema-005.webp', alt: 'Povești la Sunnyville', caption: 'Povești și lectură', col: 'col-span-4', h: '440px' },
  { src: '/images/gal-cinema-006.webp', alt: 'Evenimente Sunnyville', caption: 'Evenimente tematice', col: 'col-span-8', h: '440px' },
];

export default function Galerie() {
  const [hovered, setHovered] = useState<number | null>(null);
  const headerRef = useScrollReveal<HTMLDivElement>();
  const row1Ref = useScrollReveal<HTMLDivElement>({ threshold: 0.06 });
  const row2Ref = useScrollReveal<HTMLDivElement>({ threshold: 0.06 });
  const row3Ref = useScrollReveal<HTMLDivElement>({ threshold: 0.06 });

  return (
    <section
      id="galerie"
      className="relative py-32 overflow-hidden section-arc"
      style={{ background: 'linear-gradient(170deg, #1A2530 0%, #243040 60%, #1E2A38 100%)', fontFamily: "'Nunito', sans-serif" }}
    >
      <div className="blob-organic glow-pulse-slow absolute top-0 left-1/4 w-96 h-96 pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(245,184,0,0.07) 0%, transparent 70%)' }}></div>
      <div className="section-number left-10 top-10" style={{ color: '#FFFFFF' }}>06</div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        <div ref={headerRef} className="grid lg:grid-cols-12 gap-8 mb-16 items-end">
          <div className="lg:col-span-7">
            <div data-reveal="fade" className="flex items-center gap-4 mb-6">
              <div className="h-px flex-1 max-w-[40px]" style={{ background: '#F5B800' }}></div>
              <span className="text-xs font-bold uppercase tracking-[0.2em]" style={{ color: '#F5B800' }}>Momente reale</span>
            </div>
            <h4 data-reveal="up" data-delay="80">
              <a href="#galerie" className="block leading-tight" style={{ fontSize: 'clamp(34px, 4vw, 50px)' }}>
                <span className="font-extrabold text-white">Viața de zi cu zi </span>
                <span style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic', color: '#F5B800', fontWeight: 700 }}>la Sunnyville</span>
              </a>
            </h4>
          </div>
          <div className="lg:col-span-5">
            <p data-reveal="right" data-delay="180" className="leading-relaxed" style={{ color: 'rgba(255,255,255,0.50)', fontSize: '16px', lineHeight: 1.8 }}>
              Atmosfera unei grădinițe se simte cel mai bine în imagini — activități, <span style={{ color: 'rgba(255,255,255,0.78)' }}>momente tematice</span>, joc și experiențe zilnice.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-3 md:gap-4">

          {/* Row 1 */}
          <div ref={row1Ref} className="col-span-12 grid grid-cols-12 gap-3 md:gap-4">
            {galleryImages.slice(0, 2).map((img, idx) => (
              <div
                key={img.src}
                data-reveal={idx === 0 ? 'left' : 'right'}
                data-delay={String(idx * 100)}
                className={`${idx === 0 ? 'col-span-12 md:col-span-8' : 'col-span-12 md:col-span-4'} relative overflow-hidden rounded-2xl cursor-pointer group`}
                style={{ height: idx === 0 ? 'clamp(220px, 25vw, 360px)' : 'clamp(200px, 22vw, 320px)' }}
                onMouseEnter={() => setHovered(idx)}
                onMouseLeave={() => setHovered(null)}
              >
                <img src={img.src} alt={img.alt} loading="lazy" className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-106" style={{ transition: 'transform 0.8s cubic-bezier(0.16,1,0.3,1)' }} />
                <div className="absolute inset-0 transition-opacity duration-400" style={{ background: 'linear-gradient(to top, rgba(26,37,48,0.72) 0%, transparent 50%)', opacity: hovered === idx ? 1 : 0.4 }}></div>
                <div className="absolute bottom-0 left-0 right-0 p-5 transition-all duration-400" style={{ transform: hovered === idx ? 'translateY(0)' : 'translateY(10px)', opacity: hovered === idx ? 1 : 0 }}>
                  <span className="text-white font-bold text-sm tracking-wide">{img.caption}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Row 2 */}
          <div ref={row2Ref} className="col-span-12 grid grid-cols-12 gap-3 md:gap-4">
            {galleryImages.slice(2, 5).map((img, idx) => (
              <div
                key={img.src}
                data-reveal="up"
                data-delay={String(idx * 120)}
                className={`col-span-12 sm:col-span-6 md:col-span-4 relative overflow-hidden rounded-2xl cursor-pointer group`}
                style={{ height: 'clamp(200px, 22vw, 380px)' }}
                onMouseEnter={() => setHovered(idx + 2)}
                onMouseLeave={() => setHovered(null)}
              >
                <img src={img.src} alt={img.alt} loading="lazy" className="w-full h-full object-cover object-top" style={{ transition: 'transform 0.8s cubic-bezier(0.16,1,0.3,1)' }} />
                <div className="absolute inset-0 transition-opacity duration-400" style={{ background: 'linear-gradient(to top, rgba(26,37,48,0.72) 0%, transparent 55%)', opacity: hovered === idx + 2 ? 1 : 0.4 }}></div>
                <div className="absolute bottom-0 left-0 right-0 p-5 transition-all duration-400" style={{ transform: hovered === idx + 2 ? 'translateY(0)' : 'translateY(10px)', opacity: hovered === idx + 2 ? 1 : 0 }}>
                  <span className="text-white font-bold text-sm tracking-wide">{img.caption}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Row 3 */}
          <div ref={row3Ref} className="col-span-12 grid grid-cols-12 gap-3 md:gap-4">
            <div
              data-reveal="left"
              className="col-span-12 md:col-span-8 relative overflow-hidden rounded-2xl cursor-pointer group"
              style={{ height: 'clamp(220px, 25vw, 380px)' }}
              onMouseEnter={() => setHovered(5)}
              onMouseLeave={() => setHovered(null)}
            >
              <img src={galleryImages[5].src} alt={galleryImages[5].alt} loading="lazy" className="w-full h-full object-cover object-top" style={{ transition: 'transform 0.8s cubic-bezier(0.16,1,0.3,1)' }} />
              <div className="absolute inset-0 transition-opacity duration-400" style={{ background: 'linear-gradient(to right, rgba(26,37,48,0.65) 0%, transparent 60%)', opacity: hovered === 5 ? 1 : 0.5 }}></div>
              <div className="absolute bottom-0 left-0 p-7 transition-all duration-400" style={{ transform: hovered === 5 ? 'translateY(0)' : 'translateY(10px)', opacity: hovered === 5 ? 1 : 0 }}>
                <span className="text-white font-bold text-base tracking-wide">{galleryImages[5].caption}</span>
              </div>
            </div>
            <div
              data-reveal="right"
              data-delay="150"
              className="col-span-12 md:col-span-4 rounded-2xl flex flex-col items-center justify-center p-8"
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', height: 'clamp(160px, 20vw, 380px)', minHeight: '160px' }}
            >
              <i className="ri-image-2-line text-3xl mb-4" style={{ color: 'rgba(245,184,0,0.55)' }}></i>
              <p className="text-center font-semibold" style={{ color: 'rgba(255,255,255,0.45)', fontSize: '14px', lineHeight: 1.65 }}>
                Spații gândite<br />pentru copii,<br />activități pline<br />de culoare
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
