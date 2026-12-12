import React, { useState } from 'react';
import BookCover from '../components/BookCover';
import BookCard from '../components/BookCard';

export default function HomePage({
  t,
  lang,
  selectedCity,
  cityBooks,
  allBooks,
  currentUser,
  isAdmin,
  setActiveTab,
  setDealFilter,
  onOpenAuth,
  onStartChat,
  onDeleteBook,
}) {
  const [pickedPin, setPickedPin] = useState(cityBooks[0] || null);
  return (
    <div className="space-y-12">
      <section className="bg-card border border-borderPaper rounded-2xl p-6 sm:p-10 shadow-sm relative overflow-hidden">
        <div className="grid md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sand text-xs font-semibold text-ink border border-borderPaper">
              <span>📖</span>
              <span>{t.heroBadge}</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-bold leading-tight text-ink">
              {t.heroTitle}
            </h1>
            <p className="text-muted text-base sm:text-lg leading-relaxed max-w-xl">
              {t.heroSub}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                onClick={() => setActiveTab('catalog')}
                className="bg-terracotta hover:bg-terracottaHover text-white font-medium px-6 py-3 rounded-xl transition shadow-sm"
              >
                {t.heroCtaPrimary} ({selectedCity})
              </button>
              <button
                onClick={() => (currentUser ? setActiveTab('profile') : onOpenAuth())}
                className="bg-paper hover:bg-sand text-ink border border-borderPaper font-medium px-5 py-3 rounded-xl transition"
              >
                {t.heroCtaSecondary}
              </button>
            </div>
          </div>

          <div className="md:col-span-5 bg-paper border border-borderPaper rounded-xl p-4 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-ink">🗺️ {selectedCity}</span>
              <span className="text-olive font-semibold">● {cityBooks.length} {lang === 'uk' ? 'пропозицій на мапі' : 'pins on map'}</span>
            </div>

            <div className="relative rounded-xl overflow-hidden border border-borderPaper bg-[#EDE6D6]" style={{ height: '190px' }}>
              <svg viewBox="0 0 400 200" style={{ width: '100%', height: '100%' }}>
                <rect width="400" height="200" fill="#EDE6D6" />
                <circle cx="95" cy="55" r="32" fill="#DCE3D1" />
                <circle cx="310" cy="145" r="40" fill="#DCE3D1" />
                <path d="M 0 130 Q 140 110, 240 140 T 400 120" fill="none" stroke="#CBD8DC" strokeWidth="14" />
                <line x1="60" y1="0" x2="140" y2="200" stroke="#DFD5C0" strokeWidth="4" />
                <line x1="250" y1="0" x2="190" y2="200" stroke="#DFD5C0" strokeWidth="5" />
                <line x1="0" y1="80" x2="400" y2="100" stroke="#DFD5C0" strokeWidth="4" />
              </svg>

              {cityBooks.map((b) => (
                <button
                  key={b.id}
                  onClick={() => setPickedPin(b)}
                  style={{ left: `${b.x}%`, top: `${b.y}%`, position: 'absolute', transform: 'translate(-50%, -50%)' }}
                  className={b.type === 'swap' ? 'bg-olive' : 'bg-terracotta'}
                  title={b.title}
                >
                  📖
                </button>
              ))}
            </div>

            {pickedPin ? (
              <div className="bg-card border border-borderPaper rounded-lg p-3 flex items-center justify-between gap-2 text-xs">
                <div className="min-w-0">
                  <div className="font-serif font-bold text-sm text-ink truncate">{pickedPin.title}</div>
                  <div className="text-muted">👤 {pickedPin.ownerName} · 📍 {pickedPin.district}</div>
                </div>
                <button
                  onClick={() => onStartChat(pickedPin)}
                  className="bg-ink text-paper shrink-0"
                >
                  {pickedPin.type === 'swap' ? t.dealSwap : pickedPin.price}
                </button>
              </div>
            ) : (
              <p className="text-xs text-muted text-center">
                {lang === 'uk' ? 'Натисніть на меточку на мапі' : 'Click any pin on the map'}
              </p>
            )}
          </div>

        </div>
      </section>

      <section>
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-serif text-2xl font-bold text-ink">
            {t.swapSectionTitle}: <span className="text-terracotta">{selectedCity}</span>
          </h2>
          <button
            onClick={() => { setDealFilter('swap'); setActiveTab('catalog'); }}
            className="text-sm font-medium text-terracotta hover:underline"
          >
            {t.viewAll}
          </button>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {cityBooks.filter((b) => b.type === 'swap').slice(0, 3).map((book) => (
            <BookCard
              key={book.id}
              book={book}
              t={t}
              currentUser={currentUser}
              isAdmin={isAdmin}
              onAction={() => onStartChat(book)}
              onDelete={() => onDeleteBook(book.id)}
            />
          ))}
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-serif text-2xl font-bold text-ink">{t.sellSectionTitle}</h2>
          <button
            onClick={() => { setDealFilter('sell'); setActiveTab('catalog'); }}
            className="text-sm font-medium text-terracotta hover:underline"
          >
            {t.viewAll}
          </button>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {allBooks.filter((b) => b.type === 'sell').slice(0, 3).map((book) => (
            <BookCard
              key={book.id}
              book={book}
              t={t}
              currentUser={currentUser}
              isAdmin={isAdmin}
              onAction={() => onStartChat(book)}
              onDelete={() => onDeleteBook(book.id)}
            />
          ))}
        </div>
      </section>

      <section className="bg-sand/70 border border-borderPaper rounded-2xl p-6 sm:p-8">
        <h2 className="font-serif text-2xl font-bold text-ink mb-6 text-center">{t.howItWorks}</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { title: t.step1Title, desc: t.step1Desc },
            { title: t.step2Title, desc: t.step2Desc },
            { title: t.step3Title, desc: t.step3Desc },
          ].map((st, idx) => (
            <div key={idx} className="bg-card border border-borderPaper rounded-xl p-5">
              <h3 className="font-serif font-bold text-lg text-ink mb-2">{st.title}</h3>
              <p className="text-sm text-muted leading-relaxed">{st.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
