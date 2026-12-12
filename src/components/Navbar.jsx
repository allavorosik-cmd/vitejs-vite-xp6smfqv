import React from 'react';
import { CITIES } from '../data/mockData';

export default function Navbar({
  t,
  lang,
  setLang,
  activeTab,
  setActiveTab,
  selectedCity,
  onCityChange,
  searchQuery,
  setSearchQuery,
  currentUser,
  isAdmin,
  onOpenAuth,
  onLogout,
  cityBooksCount,
  chatsCount,
}) {
  const navItems = [
    { id: 'home', label: t.navHome },
    { id: 'catalog', label: `${t.navCatalog} (${cityBooksCount})` },
    { id: 'chat', label: `${t.navChat}${chatsCount ? ` (${chatsCount})` : ''}` },
    { id: 'club', label: t.navClub },
    { id: 'profile', label: t.navProfile },
    ...(isAdmin ? [{ id: 'admin', label: `★ ${t.navAdmin}` }] : []),
  ];

  return (
    <header className="sticky top-0 z-30 bg-card/95 backdrop-blur border-b border-borderPaper">
      <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <button onClick={() => setActiveTab('home')} className="flex items-center gap-2.5 text-left">
          <div className="w-9 h-9 rounded-lg bg-ink text-paper flex items-center justify-center font-serif font-bold text-lg shadow-sm">
            B
          </div>
          <div>
            <span className="font-serif font-bold text-xl tracking-tight text-ink block leading-none">
              BookLoop
            </span>
            <span className="text-[11px] text-muted hidden sm:block">{t.tagline}</span>
          </div>
        </button>

        <div className="flex-1 max-w-md order-3 md:order-2 w-full md:w-auto">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              if (activeTab !== 'catalog') setActiveTab('catalog');
            }}
            placeholder={t.searchPlaceholder}
            className="w-full px-3.5 py-1.5 text-sm bg-paper border border-borderPaper rounded-lg focus:outline-none focus:border-terracotta"
          />
        </div>

        <div className="flex items-center gap-2 order-2 md:order-3">
          <div className="flex items-center gap-1 bg-paper border border-borderPaper rounded-lg px-2.5 py-1.5 text-xs sm:text-sm">
            <span>📍</span>
            <select
              value={selectedCity}
              onChange={(e) => onCityChange(e.target.value)}
              className="bg-transparent font-medium text-ink focus:outline-none cursor-pointer"
            >
              {CITIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <div className="flex border border-borderPaper rounded-lg overflow-hidden text-xs font-semibold">
            <button
              onClick={() => setLang('uk')}
              className={`px-2 py-1.5 transition ${lang === 'uk' ? 'bg-ink text-paper' : 'bg-card text-muted'}`}
            >
              UA
            </button>
            <button
              onClick={() => setLang('en')}
              className={`px-2 py-1.5 transition ${lang === 'en' ? 'bg-ink text-paper' : 'bg-card text-muted'}`}
            >
              EN
            </button>
          </div>

          {currentUser ? (
            <div className="flex items-center gap-2">
              <button
                onClick={() => setActiveTab('profile')}
                className="text-xs sm:text-sm font-medium bg-sand px-3 py-1.5 rounded-lg border border-borderPaper flex items-center gap-1.5"
              >
                <span>{currentUser.name}</span>
                {isAdmin && (
                  <span className="bg-terracotta text-white text-[10px] px-1.5 py-0.5 rounded font-bold uppercase">
                    Admin
                  </span>
                )}
              </button>
              <button onClick={onLogout} className="text-xs text-muted hover:text-terracotta underline">
                {t.logoutBtn}
              </button>
            </div>
          ) : (
            <button
              onClick={onOpenAuth}
              className="bg-terracotta hover:bg-terracottaHover text-white text-xs sm:text-sm font-medium px-3.5 py-1.5 rounded-lg transition shadow-sm"
            >
              {t.loginBtn}
            </button>
          )}
        </div>
      </div>

      <nav className="bg-paper/80 border-t border-borderPaper">
        <div className="max-w-6xl mx-auto px-4 flex items-center gap-1 sm:gap-2 overflow-x-auto py-1.5 text-sm">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`px-3.5 py-1.5 rounded-lg whitespace-nowrap font-medium transition ${
                activeTab === item.id
                  ? 'bg-ink text-paper shadow-sm'
                  : 'text-muted hover:text-ink hover:bg-sand/70'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </nav>
    </header>
  );
}
