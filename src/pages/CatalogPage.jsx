import React, { useState } from 'react';
import { GENRES } from '../data/mockData';
import BookCover from '../components/BookCover';
import BookCard from '../components/BookCard';

export default function CatalogPage({
  t,
  lang,
  selectedCity,
  books,
  dealFilter,
  setDealFilter,
  genreFilter,
  setGenreFilter,
  searchQuery,
  setSearchQuery,
  currentUser,
  isAdmin,
  onStartChat,
  onDeleteBook,
}) {
  const [selectedMapBook, setSelectedMapBook] = useState(null);

  return (
    <div className="space-y-8">
      <div className="bg-card border border-borderPaper rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: 'all', label: t.filterAll },
            { id: 'swap', label: t.filterSwap },
            { id: 'sell', label: t.filterSell },
          ].map((f) => (
            <button
              key={f.id}
              onClick={() => setDealFilter(f.id)}
              className={`px-3.5 py-1.5 rounded-lg text-sm font-medium border transition ${
                dealFilter === f.id
                  ? 'bg-ink text-paper border-ink'
                  : 'bg-paper text-ink border-borderPaper hover:bg-sand'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            value={genreFilter}
            onChange={(e) => setGenreFilter(e.target.value)}
            className="px-3 py-1.5 text-sm bg-paper border border-borderPaper rounded-lg focus:outline-none"
          >
            <option value="all">{t.allGenres}</option>
            {GENRES.map((g) => <option key={g} value={g}>{g}</option>)}
          </select>

          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t.searchPlaceholder}
            className="px-3 py-1.5 text-sm bg-paper border border-borderPaper rounded-lg focus:outline-none"
          />
        </div>
      </div>

      <div className="bg-card border border-borderPaper rounded-2xl p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <h2 className="font-serif text-xl font-bold text-ink">{t.mapTitle}: {selectedCity}</h2>
            <p className="text-xs text-muted">{t.mapHint}</p>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-olive inline-block"></span> {t.legendSwap}
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-terracotta inline-block"></span> {t.legendSell}
            </span>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-8 relative h-72 sm:h-80 rounded-xl overflow-hidden border border-borderPaper bg-[#EDE6D6]">
            <svg viewBox="0 0 800 400" className="w-full h-full object-cover">
              <rect width="800" height="400" fill="#EDE6D6" />
              <circle cx="180" cy="110" r="55" fill="#DCE3D1" />
              <circle cx="620" cy="290" r="70" fill="#DCE3D1" />
              <path d="M 0 260 Q 250 220, 480 280 T 800 240" fill="none" stroke="#CBD8DC" strokeWidth="22" />
              <line x1="120" y1="0" x2="280" y2="400" stroke="#DFD5C0" strokeWidth="6" />
              <line x1="480" y1="0" x2="360" y2="400" stroke="#DFD5C0" strokeWidth="8" />
              <line x1="0" y1="150" x2="800" y2="190" stroke="#DFD5C0" strokeWidth="6" />
              <circle cx="390" cy="180" r="85" fill="none" stroke="#D5C8B0" strokeWidth="4" strokeDasharray="8 6" />
            </svg>

            <div className="absolute top-3 left-3 bg-card/90 backdrop-blur px-2.5 py-1 rounded text-[11px] font-semibold text-muted border border-borderPaper">
              {selectedCity.toUpperCase()} — {lang === 'uk' ? 'МАПА ЧИТАЧІВ' : 'READERS MAP'}
            </div>

            {books.map((b) => (
              <button
                key={b.id}
                onClick={() => setSelectedMapBook(b)}
                style={{ left: `${b.x}%`, top: `${b.y}%` }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 px-2.5 py-1 rounded-full text-white text-xs font-semibold shadow-md transition transform hover:scale-110 flex items-center gap-1 ${
                  b.type === 'swap' ? 'bg-olive' : 'bg-terracotta'
                } ${selectedMapBook && selectedMapBook.id === b.id ? 'ring-4 ring-ink/30 scale-110' : ''}`}
              >
                <span>📖</span>
                <span className="max-w-[90px] truncate hidden sm:inline">{b.title}</span>
              </button>
            ))}
          </div>

          <div className="lg:col-span-4 bg-paper border border-borderPaper rounded-xl p-4 flex flex-col justify-between">
            {selectedMapBook ? (
              <div className="space-y-3">
                <div className="flex gap-3">
                  <BookCover title={selectedMapBook.title} author={selectedMapBook.author} themeId={selectedMapBook.coverTheme} size="sm" />
                  <div>
                    <span
                      className={`inline-block text-[11px] font-semibold px-2 py-0.5 rounded mb-1 ${
                        selectedMapBook.type === 'swap' ? 'bg-olive/15 text-olive' : 'bg-terracotta/15 text-terracotta'
                      }`}
                    >
                      {selectedMapBook.type === 'swap' ? t.dealSwap : `${t.dealSell} · ${selectedMapBook.price}`}
                    </span>
                    <h4 className="font-serif font-bold text-base leading-snug">{selectedMapBook.title}</h4>
                    <p className="text-xs text-muted">{selectedMapBook.author}</p>
                    <p className="text-xs text-muted mt-1">📍 {selectedMapBook.district}</p>
                  </div>
                </div>
                {selectedMapBook.type === 'swap' && (
                  <div className="bg-card p-2.5 rounded-lg border border-borderPaper text-xs">
                    <span className="font-semibold text-ink block mb-0.5">{t.wantsInReturn}</span>
                    <span className="text-muted">{selectedMapBook.wantInReturn}</span>
                  </div>
                )}
                <button
                  onClick={() => onStartChat(selectedMapBook)}
                  className="w-full bg-ink hover:bg-terracotta text-paper text-sm font-medium py-2 rounded-lg transition"
                >
                  {selectedMapBook.type === 'swap' ? t.offerSwap : t.buyBook}
                </button>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center text-muted p-4">
                <span className="text-3xl mb-2">🗺️</span>
                <p className="text-sm">
                  {lang === 'uk'
                    ? 'Оберіть будь-яку позначку на мапі зліва, щоб побачити деталі книги та запропонувати обмін.'
                    : 'Click any pin on the map to inspect the book details and start a chat.'}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {books.length === 0 ? (
        <div className="bg-card border border-borderPaper rounded-2xl p-10 text-center text-muted">
          {t.noBooksFound}
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {books.map((book) => (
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
      )}
    </div>
  );
}
