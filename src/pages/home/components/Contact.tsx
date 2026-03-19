import { useScrollReveal } from '../../../hooks/useScrollReveal';

export default function Contact() {
  const headerRef = useScrollReveal<HTMLDivElement>();
  const leftRef = useScrollReveal<HTMLDivElement>({ threshold: 0.08 });
  const rightRef = useScrollReveal<HTMLDivElement>({ threshold: 0.08 });

  return (
    <section
      id="contact"
      className="relative py-32 overflow-hidden section-arc"
      style={{ background: 'linear-gradient(160deg, #1A2530 0%, #243040 100%)', fontFamily: "'Nunito', sans-serif" }}
    >
      <div className="blob-organic glow-pulse-slow absolute top-0 left-1/3 w-96 h-96 pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(245,184,0,0.08) 0%, transparent 70%)' }}></div>
      <div className="blob-organic-alt absolute bottom-0 right-0 w-80 h-80 pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(232,134,106,0.06) 0%, transparent 70%)' }}></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div ref={headerRef} className="grid lg:grid-cols-12 gap-16 items-start">

          {/* Left */}
          <div ref={leftRef} className="lg:col-span-5">
            <div data-reveal="fade" className="flex items-center gap-4 mb-6">
              <div className="h-px w-10" style={{ background: '#F5B800' }}></div>
              <span className="text-xs font-bold uppercase tracking-[0.2em]" style={{ color: '#F5B800' }}>Suntem aici pentru tine</span>
            </div>
            <h4 data-reveal="up" data-delay="80">
              <a href="#contact" className="block leading-tight font-extrabold text-white" style={{ fontSize: 'clamp(34px, 4vw, 48px)' }}>Contact</a>
            </h4>
            <h2 data-reveal="up" data-delay="160" className="font-extrabold text-white mb-2 mt-2" style={{ fontSize: '22px' }}>Sunnyville Kindergarten</h2>
            <p data-reveal="up" data-delay="220" className="mb-10" style={{ color: 'rgba(255,255,255,0.45)', fontSize: '15px' }}>Grădiniță privată cu program prelungit — Sector 3, București</p>

            <div data-reveal="up" data-delay="300" className="flex flex-col gap-4 mb-8">
              {[
                { icon: 'ri-map-pin-line', label: 'Adresă', value: 'Str. Vitejilor nr. 2A\nSector 3, București', href: 'https://maps.google.com/?q=Str.+Vitejilor+nr.+2A,+Sector+3,+Bucuresti', linkLabel: 'Deschide în Google Maps' },
                { icon: 'ri-phone-line', label: 'Telefon', value: '0721 868 825', href: 'tel:+40721868825', linkLabel: null },
                { icon: 'ri-mail-line', label: 'Email', value: 'info@gradinitasunnyville.ro', href: 'mailto:info@gradinitasunnyville.ro', linkLabel: null },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-4 p-5 rounded-2xl transition-all duration-300 hover:translate-x-1" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}>
                  <div className="w-10 h-10 flex items-center justify-center rounded-xl flex-shrink-0" style={{ background: 'rgba(245,184,0,0.15)' }}>
                    <i className={`${item.icon} text-base`} style={{ color: '#F5B800' }}></i>
                  </div>
                  <div>
                    <p className="font-bold text-white text-sm mb-0.5">{item.label}</p>
                    <a href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel={item.href.startsWith('http') ? 'nofollow noopener noreferrer' : undefined} className="text-sm leading-relaxed hover:underline cursor-pointer whitespace-pre-line" style={{ color: 'rgba(255,255,255,0.58)' }}>{item.value}</a>
                    {item.linkLabel && (
                      <a href={item.href} target="_blank" rel="nofollow noopener noreferrer" className="block mt-1.5 text-xs font-bold cursor-pointer hover:underline" style={{ color: '#F5B800' }}>
                        <i className="ri-external-link-line text-xs mr-1"></i>{item.linkLabel}
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div data-reveal="up" data-delay="420" className="flex flex-wrap gap-3">
              <a href="https://wa.me/40721868825" target="_blank" rel="nofollow noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-3 rounded-full font-bold text-sm cursor-pointer transition-all hover:scale-105 whitespace-nowrap" style={{ background: '#25D366', color: '#fff' }}>
                <i className="ri-whatsapp-line text-base"></i>WhatsApp
              </a>
              <a href="https://www.facebook.com/gradinitasunnyville" target="_blank" rel="nofollow noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-3 rounded-full font-bold text-sm cursor-pointer transition-all hover:scale-105 whitespace-nowrap" style={{ background: 'rgba(255,255,255,0.10)', color: '#fff', border: '1px solid rgba(255,255,255,0.15)' }}>
                <i className="ri-facebook-fill text-base"></i>Facebook
              </a>
              <a href="https://www.instagram.com/gradinitasunnyville" target="_blank" rel="nofollow noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-3 rounded-full font-bold text-sm cursor-pointer transition-all hover:scale-105 whitespace-nowrap" style={{ background: 'rgba(255,255,255,0.10)', color: '#fff', border: '1px solid rgba(255,255,255,0.15)' }}>
                <i className="ri-instagram-line text-base"></i>Instagram
              </a>
            </div>
          </div>

          {/* Right: Map */}
          <div ref={rightRef} className="lg:col-span-7">
            <div data-reveal="right" className="overflow-hidden rounded-3xl w-full" style={{ height: '480px', border: '1px solid rgba(255,255,255,0.08)' }}>
              <iframe
                title="Sunnyville Kindergarten - Locatie Harta"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2849.2!2d26.108!3d44.415!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sStr.+Vitejilor+nr.+2A%2C+Sector+3%2C+Bucure%C8%99ti!5e0!3m2!1sro!2sro!4v1700000000000!5m2!1sro!2sro"
                width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
