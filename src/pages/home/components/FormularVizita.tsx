import { useState, FormEvent } from 'react';

type FormState = 'idle' | 'loading' | 'success' | 'error';

export default function FormularVizita() {
  const [formState, setFormState] = useState<FormState>('idle');
  const [gdpr, setGdpr] = useState(false);
  const [gdprError, setGdprError] = useState(false);
  const [messageLen, setMessageLen] = useState(0);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!gdpr) {
      setGdprError(true);
      return;
    }
    setGdprError(false);
    setFormState('loading');

    const form = e.currentTarget;
    const data = new URLSearchParams();
    const formData = new FormData(form);
    formData.forEach((value, key) => {
      if (key !== 'website') data.append(key, value as string);
    });

    try {
      const res = await fetch('https://readdy.ai/api/form/d6tn127crcujsk0v1c80', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: data.toString(),
      });
      if (res.ok) {
        setFormState('success');
        form.reset();
        setGdpr(false);
        setMessageLen(0);
      } else {
        setFormState('error');
      }
    } catch {
      setFormState('error');
    }
  };

  return (
    <section
      id="formular-vizita"
      className="relative py-32 overflow-hidden"
      style={{ background: '#FFF8EE', fontFamily: "'Nunito', sans-serif" }}
    >
      {/* Decorative bg number */}
      <div className="absolute top-10 right-8 font-extrabold leading-none select-none pointer-events-none hidden lg:block"
        style={{ fontSize: '200px', color: '#F5B800', opacity: 0.05, fontFamily: "'Playfair Display', serif" }}>08</div>

      <div className="max-w-2xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-4 mb-6">
            <div className="h-px w-10" style={{ background: '#F5B800' }}></div>
            <span className="text-xs font-bold uppercase tracking-[0.2em]" style={{ color: '#F5B800' }}>Programare vizită</span>
          </div>
          <h4>
            <a href="#formular-vizita" className="block leading-tight" style={{ fontSize: 'clamp(30px, 3.5vw, 42px)' }}>
              <span className="font-extrabold" style={{ color: '#1A2530' }}>Completează </span>
              <span style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic', color: '#F5B800', fontWeight: 700 }}>formularul</span>
            </a>
          </h4>
          <p className="text-gray-500 mt-3" style={{ fontSize: '16px' }}>Te contactăm noi pentru a stabili detaliile vizitei.</p>
        </div>

        {formState === 'success' ? (
          <div
            className="rounded-2xl p-10 text-center"
            style={{ background: '#F2FAF0', border: '2px solid #7AAB6E' }}
          >
            <div className="w-16 h-16 flex items-center justify-center rounded-full mx-auto mb-4" style={{ background: '#7AAB6E22' }}>
              <i className="ri-checkbox-circle-line text-3xl" style={{ color: '#7AAB6E' }}></i>
            </div>
            <h3 className="text-xl font-extrabold text-gray-900 mb-2">Cererea a fost trimisă!</h3>
            <p className="text-gray-600">Te vom contacta în cel mai scurt timp pentru a stabili detaliile vizitei.</p>
            <button
              onClick={() => setFormState('idle')}
              className="mt-6 px-6 py-2.5 rounded-full font-bold cursor-pointer text-sm whitespace-nowrap"
              style={{ background: '#F5A623', color: '#fff' }}
            >
              Trimite o altă cerere
            </button>
          </div>
        ) : (
          <form
            id="form-vizita"
            data-readdy-form
            onSubmit={handleSubmit}
            className="rounded-3xl p-10 flex flex-col gap-5"
            style={{ background: '#FFFFFF', border: '1.5px solid rgba(245,184,0,0.20)', boxShadow: '0 8px 48px rgba(26,37,48,0.07)' }}
          >
            {/* Honeypot */}
            <input type="text" name="website" className="hidden" tabIndex={-1} autoComplete="off" />

            <div className="grid md:grid-cols-2 gap-5">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="v-nume" className="font-bold text-gray-800 text-sm">
                  Nume <span style={{ color: '#F5A623' }}>*</span>
                </label>
                <input
                  id="v-nume"
                  name="Nume"
                  type="text"
                  required
                  placeholder="Numele tău"
                  className="w-full px-4 py-3 rounded-xl text-sm text-gray-800 outline-none transition-all focus:ring-2"
                  style={{
                    background: '#fff',
                    border: '1.5px solid #FFE0A0',
                    fontFamily: "'Nunito', sans-serif",
                  }}
                  onFocus={(e) => (e.target.style.borderColor = '#F5A623')}
                  onBlur={(e) => (e.target.style.borderColor = '#FFE0A0')}
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="v-telefon" className="font-bold text-gray-800 text-sm">
                  Telefon <span style={{ color: '#F5A623' }}>*</span>
                </label>
                <input
                  id="v-telefon"
                  name="Telefon"
                  type="tel"
                  required
                  placeholder="07xx xxx xxx"
                  className="w-full px-4 py-3 rounded-xl text-sm text-gray-800 outline-none transition-all"
                  style={{
                    background: '#fff',
                    border: '1.5px solid #FFE0A0',
                    fontFamily: "'Nunito', sans-serif",
                  }}
                  onFocus={(e) => (e.target.style.borderColor = '#F5A623')}
                  onBlur={(e) => (e.target.style.borderColor = '#FFE0A0')}
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="v-email" className="font-bold text-gray-800 text-sm">
                Email <span style={{ color: '#F5A623' }}>*</span>
              </label>
              <input
                id="v-email"
                name="email"
                type="email"
                required
                placeholder="adresa@email.ro"
                className="w-full px-4 py-3 rounded-xl text-sm text-gray-800 outline-none transition-all"
                style={{
                  background: '#fff',
                  border: '1.5px solid #FFE0A0',
                  fontFamily: "'Nunito', sans-serif",
                }}
                onFocus={(e) => (e.target.style.borderColor = '#F5A623')}
                onBlur={(e) => (e.target.style.borderColor = '#FFE0A0')}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="v-mesaj" className="font-bold text-gray-800 text-sm flex items-center justify-between">
                <span>Mesaj</span>
                <span className="text-gray-400 font-normal text-xs">{messageLen}/500 caractere</span>
              </label>
              <textarea
                id="v-mesaj"
                name="Mesaj"
                rows={4}
                maxLength={500}
                placeholder="Câteva detalii despre copilul tău, vârsta, preferințe de program..."
                className="w-full px-4 py-3 rounded-xl text-sm text-gray-800 outline-none transition-all resize-none"
                style={{
                  background: '#fff',
                  border: '1.5px solid #FFE0A0',
                  fontFamily: "'Nunito', sans-serif",
                }}
                onFocus={(e) => (e.target.style.borderColor = '#F5A623')}
                onBlur={(e) => (e.target.style.borderColor = '#FFE0A0')}
                onChange={(e) => setMessageLen(e.target.value.length)}
              />
            </div>

            {/* GDPR */}
            <div className="flex gap-3 items-start">
              <input
                id="gdpr"
                type="checkbox"
                checked={gdpr}
                onChange={(e) => { setGdpr(e.target.checked); setGdprError(false); }}
                className="mt-0.5 w-4 h-4 rounded cursor-pointer flex-shrink-0"
                style={{ accentColor: '#F5A623' }}
              />
              <label htmlFor="gdpr" className="text-xs text-gray-600 leading-relaxed cursor-pointer">
                Sunt de acord cu procesarea datelor mele personale în conformitate cu{' '}
                <button
                  type="button"
                  className="underline cursor-pointer"
                  style={{ color: '#F5A623' }}
                  onClick={() => {
                    const modal = document.getElementById('modal-confidentialitate');
                    if (modal) modal.style.display = 'flex';
                  }}
                >
                  Politica de Confidențialitate
                </button>
                . <span style={{ color: '#E8941A' }}>*</span>
              </label>
            </div>
            {gdprError && (
              <p className="text-sm font-semibold -mt-2" style={{ color: '#E06B8B' }}>
                Acordul GDPR este obligatoriu.
              </p>
            )}

            {formState === 'error' && (
              <p className="text-sm font-semibold text-center" style={{ color: '#E06B8B' }}>
                A apărut o eroare. Te rugăm să încerci din nou sau să ne contactezi direct.
              </p>
            )}

            <button
              type="submit"
              disabled={formState === 'loading'}
              className="w-full py-4 rounded-xl font-bold text-white text-base cursor-pointer transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap disabled:opacity-60"
              style={{ background: 'linear-gradient(135deg, #F5A623, #E8941A)' }}
            >
              {formState === 'loading' ? (
                <span className="flex items-center justify-center gap-2">
                  <i className="ri-loader-4-line animate-spin"></i> Se trimite...
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  <i className="ri-send-plane-line"></i> Trimite cererea
                </span>
              )}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
