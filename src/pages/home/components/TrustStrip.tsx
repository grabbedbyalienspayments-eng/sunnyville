const items = [
  { icon: 'ri-lightbulb-flash-line', label: 'Learning is experience', color: '#F5B800' },
  { icon: 'ri-shield-check-line', label: 'Mediu cald și sigur', color: '#7AAB6E' },
  { icon: 'ri-palette-line', label: 'Activități educative variate', color: '#E8866A' },
  { icon: 'ri-heart-2-line', label: 'Comunicare apropiată cu părinții', color: '#87B5C8' },
];

export default function TrustStrip() {
  return (
    <section
      className="relative w-full"
      style={{ background: '#FEFCF7', fontFamily: "'Nunito', sans-serif" }}
    >
      {/* Top decorative line */}
      <div className="w-full h-px" style={{ background: 'linear-gradient(90deg, transparent, #F5B800, #E8866A, #7AAB6E, transparent)' }}></div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {items.map((item, i) => (
            <div key={i} className="flex items-center gap-4 group flex-1 justify-center">
              {/* Vertical divider (not first) */}
              {i > 0 && (
                <div
                  className="hidden md:block h-10 w-px flex-shrink-0"
                  style={{ background: 'linear-gradient(to bottom, transparent, #E8DDD0, transparent)' }}
                ></div>
              )}
              <div className="flex items-center gap-4 justify-center">
                <div
                  className="w-10 h-10 flex items-center justify-center rounded-2xl flex-shrink-0 transition-transform duration-300 group-hover:scale-110"
                  style={{ background: `${item.color}18` }}
                >
                  <i className={`${item.icon} text-base`} style={{ color: item.color }}></i>
                </div>
                <span
                  className="font-bold whitespace-nowrap"
                  style={{ color: '#1A2530', fontSize: '14px', letterSpacing: '-0.01em' }}
                >
                  {item.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="w-full h-px" style={{ background: 'linear-gradient(90deg, transparent, #E8DDD0, transparent)' }}></div>
    </section>
  );
}
