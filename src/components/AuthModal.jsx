import React, { useState } from 'react';
import { CITIES } from '../data/mockData';

export default function AuthModal({ t, isOpen, onClose, onAuth }) {
  const [mode, setMode] = useState('register');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [city, setCity] = useState('Львів');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    const ok = onAuth({ mode, name, email, pass, city });
    if (!ok) setError(t.authError);
  };

  return (
    <div className="fixed inset-0 z-50 bg-ink/50 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-card border border-borderPaper rounded-2xl max-w-md w-full p-6 shadow-xl">
        <div className="flex items-center justify-between border-b border-borderPaper pb-3 mb-4">
          <div className="flex gap-2">
            <button
              onClick={() => { setMode('register'); setError(''); }}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium ${mode === 'register' ? 'bg-ink text-paper' : 'text-muted'}`}
            >
              {t.authRegTab}
            </button>
            <button
              onClick={() => { setMode('login'); setError(''); }}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium ${mode === 'login' ? 'bg-ink text-paper' : 'text-muted'}`}
            >
              {t.authLoginTab}
            </button>
          </div>
          <button onClick={onClose} className="text-muted hover:text-ink text-lg font-bold px-2">✕</button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          {mode === 'register' && (
            <div>
              <label className="block text-xs font-semibold text-muted mb-1">{t.nameLabel}</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Алла"
                className="w-full px-3.5 py-2 text-sm bg-paper border border-borderPaper rounded-lg"
              />
            </div>
          )}
          <div>
            <label className="block text-xs font-semibold text-muted mb-1">{t.emailLabel}</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="allavorosik@gmail.com"
              className="w-full px-3.5 py-2 text-sm bg-paper border border-borderPaper rounded-lg"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-muted mb-1">{t.passLabel}</label>
            <input
              type="password"
              value={pass}
              onChange={(e) => setPass(e.target.value)}
              placeholder="••••••"
              className="w-full px-3.5 py-2 text-sm bg-paper border border-borderPaper rounded-lg"
            />
          </div>
          {mode === 'register' && (
            <div>
              <label className="block text-xs font-semibold text-muted mb-1">{t.yourCity}</label>
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full px-3.5 py-2 text-sm bg-paper border border-borderPaper rounded-lg"
              >
                {CITIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          )}

          {error && <p className="text-xs text-terracotta font-medium">{error}</p>}

          <button
            type="submit"
            className="w-full bg-terracotta hover:bg-terracottaHover text-white font-medium py-2.5 rounded-xl transition mt-2"
          >
            {mode === 'register' ? t.authSubmitReg : t.authSubmitLogin}
          </button>
        </form>
      </div>
    </div>
  );
}
