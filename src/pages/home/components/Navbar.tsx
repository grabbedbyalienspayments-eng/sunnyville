import { useState, useEffect } from 'react';

const navLinks = [
  { label: 'Acasă', href: '#acasa' },
  { label: 'Despre noi', href: '#despre-noi' },
  { label: 'De ce Sunnyville', href: '#de-ce-sunnyville' },
  { label: 'Activități', href: '#activitati' },
  { label: 'Galerie', href: '#galerie' },
  { label: 'Recenzii', href: '#recenzii' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-white/96 backdrop-blur-md' : 'bg-transparent'
      }`}
      style={{
        fontFamily: "'Nunito', sans-serif",
        borderBottom: scrolled ? '1px solid rgba(26,37,48,0.07)' : 'none',
      }}
    >
      <nav
        className="max-w-7xl mx-auto px-6 flex items-center justify-between relative transition-all duration-500"
        style={{ height: scrolled ? '76px' : '140px' }}
      >
        {/* Logo — desktop: left, mobile: absolute center */}
        <a
          href="#acasa"
          onClick={(e) => handleNav(e, '#acasa')}
          className="flex items-center gap-3 cursor-pointer flex-shrink-0 lg:static absolute left-1/2 top-1/2 lg:top-auto lg:-translate-y-0 -translate-x-1/2 -translate-y-1/2 lg:translate-x-0 lg:translate-y-0"
        >
          <h1>
            <img
              src="/images/8d1b9323cdcb.webp"
              alt="Sunnyville Kindergarten Logo"
              className="w-auto object-contain transition-all duration-500"
              style={{ height: scrolled ? '44px' : '120px' }}
            />
          </h1>
        </a>

        {/* Desktop Nav */}
        <ul className="hidden lg:flex items-center gap-0.5">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => handleNav(e, link.href)}
                className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-all duration-200 cursor-pointer whitespace-nowrap ${
                  scrolled
                    ? 'text-gray-600 hover:text-amber-600 hover:bg-amber-50'
                    : 'text-white/85 hover:text-white hover:bg-white/10'
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA Button */}
        <a
          href="#contact"
          onClick={(e) => handleNav(e, '#contact')}
          className="hidden lg:flex items-center gap-2.5 px-5 py-2.5 rounded-full text-sm font-bold whitespace-nowrap cursor-pointer transition-all duration-200 hover:scale-105 active:scale-95"
          style={{
            background: 'linear-gradient(135deg, #F5B800 0%, #E8A800 100%)',
            color: '#1A2530',
            boxShadow: scrolled ? '0 4px 16px rgba(245,184,0,0.30)' : '0 4px 20px rgba(245,184,0,0.40)',
          }}
        >
          <i className="ri-calendar-line text-sm"></i>
          Programează o vizită
        </a>

        {/* Mobile Hamburger — absolute right */}
        <button
          className="lg:hidden p-2 cursor-pointer absolute right-4"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Meniu"
        >
          <i className={`text-2xl ${menuOpen ? 'ri-close-line' : 'ri-menu-3-line'} ${scrolled ? 'text-gray-800' : 'text-white'}`}></i>
        </button>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          className="lg:hidden px-6 py-4 flex flex-col gap-1"
          style={{ background: 'rgba(254,252,247,0.98)', backdropFilter: 'blur(16px)', borderTop: '1px solid rgba(26,37,48,0.07)' }}
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNav(e, link.href)}
              className="py-3 px-4 rounded-xl text-gray-700 font-semibold hover:bg-amber-50 hover:text-amber-700 transition-colors cursor-pointer text-sm"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={(e) => handleNav(e, '#contact')}
            className="mt-2 py-3 px-5 rounded-full text-center cursor-pointer font-bold text-sm"
            style={{ background: 'linear-gradient(135deg, #F5B800, #E8A800)', color: '#1A2530' }}
          >
            Programează o vizită
          </a>
        </div>
      )}
    </header>
  );
}
