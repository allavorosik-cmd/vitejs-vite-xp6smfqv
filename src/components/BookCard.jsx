import React from 'react';
import BookCover from './BookCover';

export default function BookCard({ book, t, currentUser, isAdmin, onAction, onDelete }) {
  const isOwner = currentUser && currentUser.id === book.ownerId;

  return (
    <div className="bg-card border border-borderPaper rounded-2xl p-4 flex flex-col justify-between shadow-sm hover:shadow-md transition">
      <div>
        <div className="flex gap-4">
          <BookCover title={book.title} author={book.author} themeId={book.coverTheme} size="md" />
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <span
                className={`text-[11px] font-semibold px-2 py-0.5 rounded ${
                  book.type === 'swap' ? 'bg-olive/15 text-olive' : 'bg-terracotta/15 text-terracotta'
                }`}
              >
                {book.type === 'swap' ? t.dealSwap : `${t.dealSell} · ${book.price}`}
              </span>
              <span className="text-[11px] text-muted">{book.genre}</span>
            </div>
            <h3 className="font-serif font-bold text-base leading-snug text-ink line-clamp-2">
              {book.title}
            </h3>
            <p className="text-xs text-muted mt-0.5">{book.author}</p>
            <p className="text-xs text-muted mt-2">
              📍 {book.city}, {book.district}
            </p>
            <p className="text-[11px] text-muted mt-1">
              {t.condition} {book.condition}
            </p>
          </div>
        </div>

        {book.type === 'swap' && (
          <div className="mt-3.5 bg-paper border border-borderPaper rounded-xl p-2.5 text-xs">
            <span className="font-semibold text-ink block">{t.wantsInReturn}</span>
            <span className="text-muted line-clamp-2">{book.wantInReturn}</span>
          </div>
        )}
      </div>

      <div className="mt-4 pt-3 border-t border-borderPaper flex items-center justify-between gap-2">
        <span className="text-xs text-muted truncate">👤 {book.ownerName}</span>
        <div className="flex items-center gap-2 shrink-0">
          {(isOwner || isAdmin) && (
            <button
              onClick={onDelete}
              className="text-xs text-terracotta hover:bg-terracotta/10 px-2.5 py-1.5 rounded-lg font-medium transition"
            >
              {t.deleteListing}
            </button>
          )}
          {isOwner ? (
            <span className="text-xs text-muted italic">{t.yourListing}</span>
          ) : (
            <button
              onClick={onAction}
              className="bg-ink hover:bg-terracotta text-paper text-xs font-medium px-3.5 py-2 rounded-lg transition"
            >
              {book.type === 'swap' ? t.offerSwap : t.buyBook}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}