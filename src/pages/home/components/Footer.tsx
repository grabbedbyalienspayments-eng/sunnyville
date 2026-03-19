import { useState } from 'react';

type ModalKey = 'confidentialitate' | 'cookies' | 'termeni' | null;

const MODALS: Record<NonNullable<ModalKey>, { title: string; content: JSX.Element }> = {
  confidentialitate: {
    title: 'Politica de Confidențialitate',
    content: (
      <div className="flex flex-col gap-4 text-gray-700 text-sm leading-relaxed">
        <p><strong>Ultima actualizare:</strong> {new Date().getFullYear()}</p>
        <h3 className="font-bold text-gray-900 text-base">1. Cine suntem</h3>
        <p>Sunnyville Kindergarten, Str. Vitejilor nr. 2A, Sector 3, București. Email: info@gradinitasunnyville.ro</p>
        <h3 className="font-bold text-gray-900 text-base">2. Ce date colectăm</h3>
        <p>Colectăm date personale pe care le furnizezi voluntar prin formularul de contact: nume, număr de telefon, adresă de email și mesaj.</p>
        <h3 className="font-bold text-gray-900 text-base">3. Scopul prelucrării</h3>
        <p>Datele sunt utilizate exclusiv pentru a răspunde cererilor de programare a vizitelor și pentru comunicarea cu familiile interesate.</p>
        <h3 className="font-bold text-gray-900 text-base">4. Baza legală</h3>
        <p>Prelucrarea se bazează pe consimțământul tău explicit, acordat prin bifarea căsuței GDPR din formular.</p>
        <h3 className="font-bold text-gray-900 text-base">5. Păstrarea datelor</h3>
        <p>Datele sunt păstrate pe durata necesară soluționării cererii, sau mai îndelungat dacă există o relație contractuală.</p>
        <h3 className="font-bold text-gray-900 text-base">6. Drepturile tale</h3>
        <p>Ai dreptul la acces, rectificare, ștergere, restricționare și portabilitate a datelor. Ne poți contacta oricând la info@gradinitasunnyville.ro</p>
        <h3 className="font-bold text-gray-900 text-base">7. Contact DPA</h3>
        <p>Ai dreptul să depui plângere la Autoritatea Națională de Supraveghere a Prelucrării Datelor cu Caracter Personal (ANSPDCP).</p>
      </div>
    ),
  },
  cookies: {
    title: 'Politica Cookies',
    content: (
      <div className="flex flex-col gap-4 text-gray-700 text-sm leading-relaxed">
        <p><strong>Ultima actualizare:</strong> {new Date().getFullYear()}</p>
        <h3 className="font-bold text-gray-900 text-base">Ce sunt cookie-urile?</h3>
        <p>Cookie-urile sunt fișiere mici stocate pe dispozitivul tău atunci când vizitezi un site web.</p>
        <h3 className="font-bold text-gray-900 text-base">Ce cookie-uri folosim?</h3>
        <p><strong>Cookie-uri esențiale:</strong> Necesare pentru funcționarea de bază a site-ului. Nu colectăm date de analytics, nu folosim pixeli de tracking și nu există reclame.</p>
        <h3 className="font-bold text-gray-900 text-base">Cookie-uri terțe</h3>
        <p>Google Maps poate seta cookie-uri tehnice necesare afișării hărții interactive. Nu controlăm aceste cookie-uri.</p>
        <h3 className="font-bold text-gray-900 text-base">Controlul cookie-urilor</h3>
        <p>Poți bloca sau șterge cookie-urile din setările browserului tău. Aceasta nu va afecta experiența de navigare pe acest site.</p>
      </div>
    ),
  },
  termeni: {
    title: 'Termeni și Condiții',
    content: (
      <div className="flex flex-col gap-4 text-gray-700 text-sm leading-relaxed">
        <p><strong>Ultima actualizare:</strong> {new Date().getFullYear()}</p>
        <h3 className="font-bold text-gray-900 text-base">1. Proprietarul site-ului</h3>
        <p>Sunnyville Kindergarten, Str. Vitejilor nr. 2A, Sector 3, București. Email: info@gradinitasunnyville.ro</p>
        <h3 className="font-bold text-gray-900 text-base">2. Utilizarea site-ului</h3>
        <p>Acest site este destinat exclusiv prezentării serviciilor Sunnyville Kindergarten și facilitării contactului cu familiile interesate.</p>
        <h3 className="font-bold text-gray-900 text-base">3. Proprietate intelectuală</h3>
        <p>Conținutul acestui site (texte, imagini, design) este proprietatea Sunnyville Kindergarten și este protejat de legile privind drepturile de autor.</p>
        <h3 className="font-bold text-gray-900 text-base">4. Limitarea răspunderii</h3>
        <p>Informațiile de pe site au caracter informativ. Sunnyville Kindergarten nu garantează acuratețea permanentă a informațiilor și nu poate fi trasă la răspundere pentru eventuale erori.</p>
        <h3 className="font-bold text-gray-900 text-base">5. Modificări</h3>
        <p>Ne rezervăm dreptul de a modifica acești termeni oricând, fără notificare prealabilă. Utilizarea continuă a site-ului implică acceptarea termenilor actualizați.</p>
        <h3 className="font-bold text-gray-900 text-base">6. Legislație aplicabilă</h3>
        <p>Acești termeni sunt guvernați de legislația română în vigoare.</p>
      </div>
    ),
  },
};

export default function Footer() {
  const [activeModal, setActiveModal] = useState<ModalKey>(null);

  const openModal = (key: ModalKey) => setActiveModal(key);
  const closeModal = () => setActiveModal(null);

  const currentYear = new Date().getFullYear();

  const handleNav = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <footer
        style={{
          background: 'linear-gradient(135deg, #FFF3DC 0%, #FFF8F0 100%)',
          borderTop: '1.5px solid #FFE0A0',
          fontFamily: "'Nunito', sans-serif",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 py-14">
          <div className="grid md:grid-cols-3 gap-10 mb-10">
            {/* Brand */}
            <div className="flex flex-col gap-4">
              <img
                src="/images/8d1b9323cdcb.webp"
                alt="Sunnyville Kindergarten"
                className="w-auto object-contain object-left"
                style={{ height: '100px' }}
              />
              <p className="text-gray-600 text-sm leading-relaxed">
                Grădiniță privată cu program prelungit în Sector 3, București. Un loc cald, sigur și atent pentru copilul tău.
              </p>
              <div className="flex gap-3">
                <a
                  href="https://wa.me/40721868825"
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  className="w-9 h-9 flex items-center justify-center rounded-full cursor-pointer transition-transform hover:scale-110"
                  style={{ background: '#25D366', color: '#fff' }}
                  aria-label="WhatsApp Sunnyville"
                >
                  <i className="ri-whatsapp-line text-sm"></i>
                </a>
                <a
                  href="https://www.facebook.com/gradinitasunnyville"
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  className="w-9 h-9 flex items-center justify-center rounded-full cursor-pointer transition-transform hover:scale-110"
                  style={{ background: '#1877F2', color: '#fff' }}
                  aria-label="Facebook Sunnyville"
                >
                  <i className="ri-facebook-fill text-sm"></i>
                </a>
                <a
                  href="https://www.instagram.com/gradinitasunnyville"
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  className="w-9 h-9 flex items-center justify-center rounded-full cursor-pointer transition-transform hover:scale-110"
                  style={{ background: 'linear-gradient(135deg, #f09433, #e6683c, #dc2743, #cc2366)', color: '#fff' }}
                  aria-label="Instagram Sunnyville"
                >
                  <i className="ri-instagram-line text-sm"></i>
                </a>
              </div>
            </div>

            {/* Links */}
            <div className="flex flex-col gap-3">
              <p className="font-extrabold text-gray-900 text-sm uppercase tracking-wide mb-1">Navigare</p>
              {[
                ['Acasă', '#acasa'],
                ['Despre noi', '#despre-noi'],
                ['De ce Sunnyville', '#de-ce-sunnyville'],
                ['Activități', '#activitati'],
                ['Galerie', '#galerie'],
                ['Recenzii', '#recenzii'],
                ['Contact', '#contact'],
              ].map(([label, href]) => (
                <button
                  key={href}
                  onClick={() => handleNav(href)}
                  className="text-left text-gray-600 text-sm font-semibold cursor-pointer hover:text-amber-600 transition-colors"
                >
                  {label}
                </button>
              ))}
            </div>

            {/* Contact */}
            <div className="flex flex-col gap-3">
              <p className="font-extrabold text-gray-900 text-sm uppercase tracking-wide mb-1">Contact</p>
              <div className="flex items-start gap-2">
                <i className="ri-map-pin-line text-sm mt-0.5 flex-shrink-0" style={{ color: '#F5A623' }}></i>
                <a
                  href="https://maps.google.com/?q=Str.+Vitejilor+nr.+2A,+Sector+3,+Bucuresti"
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  className="text-gray-600 text-sm leading-relaxed hover:underline cursor-pointer"
                >
                  Str. Vitejilor nr. 2A, Sector 3, București
                </a>
              </div>
              <div className="flex items-center gap-2">
                <i className="ri-phone-line text-sm" style={{ color: '#F5A623' }}></i>
                <a href="tel:+40721868825" className="text-gray-600 text-sm font-semibold hover:underline cursor-pointer">
                  0721 868 825
                </a>
              </div>
              <div className="flex items-center gap-2">
                <i className="ri-mail-line text-sm" style={{ color: '#F5A623' }}></i>
                <a href="mailto:info@gradinitasunnyville.ro" className="text-gray-600 text-sm hover:underline cursor-pointer">
                  info@gradinitasunnyville.ro
                </a>
              </div>
              <button
                onClick={() => handleNav('#contact')}
                className="mt-2 inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-bold text-sm cursor-pointer transition-all hover:scale-105 whitespace-nowrap text-white"
                style={{ background: 'linear-gradient(135deg, #F5A623, #E8941A)' }}
              >
                <i className="ri-calendar-line text-sm"></i>
                Programează o vizită
              </button>
            </div>
          </div>

          {/* Divider */}
          <div style={{ borderTop: '1px solid #FFD88A' }} className="pt-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-gray-500 text-sm">
                &copy; {currentYear} Sunnyville Kindergarten. Toate drepturile rezervate.
              </p>
              <div className="flex flex-wrap gap-4 items-center">
                <button
                  onClick={() => openModal('confidentialitate')}
                  className="text-gray-500 text-sm hover:text-amber-600 cursor-pointer transition-colors whitespace-nowrap"
                >
                  Politica de Confidențialitate
                </button>
                <button
                  onClick={() => openModal('cookies')}
                  className="text-gray-500 text-sm hover:text-amber-600 cursor-pointer transition-colors whitespace-nowrap"
                >
                  Politica Cookies
                </button>
                <button
                  onClick={() => openModal('termeni')}
                  className="text-gray-500 text-sm hover:text-amber-600 cursor-pointer transition-colors whitespace-nowrap"
                >
                  Termeni și Condiții
                </button>
                <a
                  href="https://websiteon.ro/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 text-sm hover:text-amber-600 cursor-pointer transition-colors whitespace-nowrap"
                >
                  Website creat de WebsiteON →
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Legal Modals */}
      {activeModal && MODALS[activeModal] && (
        <div
          id={`modal-${activeModal}`}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)' }}
          onClick={(e) => { if (e.target === e.currentTarget) closeModal(); }}
        >
          <div
            className="w-full max-w-2xl rounded-3xl overflow-hidden flex flex-col"
            style={{ background: '#fff', maxHeight: '85vh' }}
          >
            <div
              className="flex items-center justify-between px-8 py-5"
              style={{ borderBottom: '1.5px solid #FFE0A0', background: '#FFF8F0' }}
            >
              <h3 className="font-extrabold text-gray-900 text-lg">{MODALS[activeModal].title}</h3>
              <button
                onClick={closeModal}
                className="w-9 h-9 flex items-center justify-center rounded-full cursor-pointer transition-colors hover:bg-amber-100"
                aria-label="Închide"
              >
                <i className="ri-close-line text-xl text-gray-600"></i>
              </button>
            </div>
            <div className="overflow-y-auto px-8 py-6 flex-1">
              {MODALS[activeModal].content}
            </div>
            <div className="px-8 py-5" style={{ borderTop: '1.5px solid #FFE0A0', background: '#FFF8F0' }}>
              <button
                onClick={closeModal}
                className="px-6 py-2.5 rounded-full font-bold text-sm cursor-pointer whitespace-nowrap text-white"
                style={{ background: 'linear-gradient(135deg, #F5A623, #E8941A)' }}
              >
                Am înțeles
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Standalone modal for GDPR link in form */}
      <div
        id="modal-confidentialitate"
        className="fixed inset-0 z-50 items-center justify-center p-4 hidden"
        style={{ background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)' }}
        onClick={(e) => {
          const target = e.target as HTMLElement;
          if (target.id === 'modal-confidentialitate') {
            target.style.display = 'none';
          }
        }}
      >
        <div
          className="w-full max-w-2xl rounded-3xl overflow-hidden flex flex-col"
          style={{ background: '#fff', maxHeight: '85vh' }}
        >
          <div
            className="flex items-center justify-between px-8 py-5"
            style={{ borderBottom: '1.5px solid #FFE0A0', background: '#FFF8F0' }}
          >
            <h3 className="font-extrabold text-gray-900 text-lg">Politica de Confidențialitate</h3>
            <button
              onClick={() => {
                const modal = document.getElementById('modal-confidentialitate');
                if (modal) modal.style.display = 'none';
              }}
              className="w-9 h-9 flex items-center justify-center rounded-full cursor-pointer hover:bg-amber-100"
              aria-label="Închide"
            >
              <i className="ri-close-line text-xl text-gray-600"></i>
            </button>
          </div>
          <div className="overflow-y-auto px-8 py-6 flex-1">
            {MODALS.confidentialitate.content}
          </div>
          <div className="px-8 py-5" style={{ borderTop: '1.5px solid #FFE0A0', background: '#FFF8F0' }}>
            <button
              onClick={() => {
                const modal = document.getElementById('modal-confidentialitate');
                if (modal) modal.style.display = 'none';
              }}
              className="px-6 py-2.5 rounded-full font-bold text-sm cursor-pointer whitespace-nowrap text-white"
              style={{ background: 'linear-gradient(135deg, #F5A623, #E8941A)' }}
            >
              Am înțeles
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
