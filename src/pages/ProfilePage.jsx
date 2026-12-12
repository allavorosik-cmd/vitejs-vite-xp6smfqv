import React, { useState } from 'react';
import { CITIES, GENRES, COVER_THEMES } from '../data/mockData';
import BookCard from '../components/BookCard';

export default function ProfilePage({
  t,
  currentUser,
  isAdmin,
  selectedCity,
  onCityChange,
  userBooks,
  onOpenAuth,
  onAddBook,
  onDeleteBook,
}) {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [genre, setGenre] = useState(GENRES[0]);
  const [district, setDistrict] = useState('');
  const [type, setType] = useState('swap');
  const [wantInReturn, setWantInReturn] = useState('');
  const [price, setPrice] = useState('');
  const [coverTheme, setCoverTheme] = useState('burgundy');

  if (!currentUser) {
    return (
      <div className="bg-card border border-borderPaper rounded-2xl p-10 text-center space-y-4">
        <p className="text-muted">{t.authNeeded}</p>
        <button onClick={onOpenAuth} className="bg-terracotta text-white font-medium px-6 py-2.5 rounded-xl">
          {t.loginBtn}
        </button>
      </div>
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !author.trim()) return;
    onAddBook({ title, author, genre, district, type, wantInReturn, price, coverTheme });
    setTitle('');
    setAuthor('');
    setDistrict('');
    setWantInReturn('');
    setPrice('');
  };

  return (
    <div className="space-y-8">
      <div className="bg-card border border-borderPaper rounded-2xl p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-serif text-2xl font-bold text-ink">{currentUser.name}</h1>
            {isAdmin && (
              <span className="bg-terracotta text-white text-xs px-2.5 py-0.5 rounded-full font-semibold">
                {t.adminBadge}
              </span>
            )}
          </div>
          <p className="text-sm text-muted">{currentUser.email}</p>
        </div>
        <div className="flex items-center gap-2 bg-paper border border-borderPaper px-4 py-2 rounded-xl text-sm">
          <span className="text-muted">{t.changeCity}:</span>
          <select
            value={selectedCity}
            onChange={(e) => onCityChange(e.target.value)}
            className="bg-transparent font-semibold text-ink focus:outline-none"
          >
            {CITIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      </div>

      <div className="bg-card border border-borderPaper rounded-2xl p-6 shadow-sm">
        <h2 className="font-serif text-xl font-bold text-ink mb-4">{t.addBookTitle}</h2>
        <form onSubmit={handleSubmit} className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-muted mb-1">{t.bookTitleLabel} *</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Наприклад: Десять негренят"
              className="w-full px-3.5 py-2 text-sm bg-paper border border-borderPaper rounded-lg"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-muted mb-1">{t.bookAuthorLabel} *</label>
            <input
              type="text"
              required
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="Наприклад: Агата Крісті"
              className="w-full px-3.5 py-2 text-sm bg-paper border border-borderPaper rounded-lg"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-muted mb-1">{t.bookGenreLabel}</label>
            <select
              value={genre}
              onChange={(e) => setGenre(e.target.value)}
              className="w-full px-3.5 py-2 text-sm bg-paper border border-borderPaper rounded-lg"
            >
              {GENRES.map((g) => <option key={g} value={g}>{g}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-muted mb-1">{t.bookDistrictLabel}</label>
            <input
              type="text"
              value={district}
              onChange={(e) => setDistrict(e.target.value)}
              placeholder="Наприклад: Центр / біля Оперного"
              className="w-full px-3.5 py-2 text-sm bg-paper border border-borderPaper rounded-lg"
            />
          </div>

          <div className="sm:col-span-2 grid sm:grid-cols-2 gap-4 pt-2 border-t border-borderPaper">
            <div>
              <label className="block text-xs font-semibold text-muted mb-1">{t.dealTypeLabel}</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setType('swap')}
                  className={`py-2 rounded-lg text-sm font-medium border ${
                    type === 'swap' ? 'bg-olive text-white border-olive' : 'bg-paper border-borderPaper'
                  }`}
                >
                  {t.dealSwap}
                </button>
                <button
                  type="button"
                  onClick={() => setType('sell')}
                  className={`py-2 rounded-lg text-sm font-medium border ${
                    type === 'sell' ? 'bg-terracotta text-white border-terracotta' : 'bg-paper border-borderPaper'
                  }`}
                >
                  {t.dealSell}
                </button>
              </div>
            </div>

            {type === 'swap' ? (
              <div>
                <label className="block text-xs font-semibold text-muted mb-1">{t.wantBookLabel}</label>
                <input
                  type="text"
                  value={wantInReturn}
                  onChange={(e) => setWantInReturn(e.target.value)}
                  placeholder={t.wantBookPh}
                  className="w-full px-3.5 py-2 text-sm bg-paper border border-borderPaper rounded-lg"
                />
              </div>
            ) : (
              <div>
                <label className="block text-xs font-semibold text-muted mb-1">{t.priceLabel}</label>
                <input
                  type="text"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="150 грн / 25 zł"
                  className="w-full px-3.5 py-2 text-sm bg-paper border border-borderPaper rounded-lg"
                />
              </div>
            )}
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-muted mb-1.5">{t.coverStyleLabel}</label>
            <div className="flex flex-wrap gap-2.5">
              {COVER_THEMES.map((th) => (
                <button
                  key={th.id}
                  type="button"
                  onClick={() => setCoverTheme(th.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border flex items-center gap-2 ${
                    coverTheme === th.id ? 'border-ink bg-sand' : 'border-borderPaper bg-paper'
                  }`}
                >
                  <span className="w-3.5 h-3.5 rounded-full inline-block" style={{ background: th.bg }}></span>
                  {th.label}
                </button>
              ))}
            </div>
          </div>

          <div className="sm:col-span-2 pt-2">
            <button
              type="submit"
              className="bg-terracotta hover:bg-terracottaHover text-white font-medium px-6 py-2.5 rounded-xl transition"
            >
              {t.publishBookBtn}
            </button>
          </div>
        </form>
      </div>

      <div>
        <h2 className="font-serif text-xl font-bold text-ink mb-4">{t.myShelfTitle}</h2>
        {userBooks.length === 0 ? (
          <div className="bg-card border border-borderPaper rounded-2xl p-8 text-center text-sm text-muted">
            {t.emptyShelf}
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {userBooks.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                t={t}
                currentUser={currentUser}
                isAdmin={isAdmin}
                onAction={() => {}}
                onDelete={() => onDeleteBook(book.id)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
