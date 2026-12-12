import React, { useState } from 'react';
import BookCover from '../components/BookCover';

export default function ClubPage({ t, clubBooks, isAdmin, onPostReview, onDeleteReview }) {
  const [reviewDrafts, setReviewDrafts] = useState({});
  const [ratingDrafts, setRatingDrafts] = useState({});

  return (
    <div className="space-y-6">
      <div className="bg-card border border-borderPaper rounded-2xl p-6">
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-ink">{t.clubTitle}</h1>
        <p className="text-sm text-muted mt-1">{t.clubSub}</p>
      </div>

      <div className="space-y-6">
        {clubBooks.map((cb) => {
          const avgRating = cb.reviews.length
            ? (cb.reviews.reduce((acc, r) => acc + r.rating, 0) / cb.reviews.length).toFixed(1)
            : '5.0';

          return (
            <div key={cb.id} className="bg-card border border-borderPaper rounded-2xl p-6 shadow-sm">
              <div className="flex flex-col sm:flex-row gap-5">
                <BookCover title={cb.title} author={cb.author} themeId={cb.coverTheme} size="md" />
                <div className="flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="font-serif text-xl font-bold text-ink">{cb.title}</h2>
                    <span className="bg-sand px-3 py-1 rounded-full text-xs font-bold text-ink border border-borderPaper">
                      ★ {avgRating} ({cb.reviews.length} {t.reviewsCount})
                    </span>
                  </div>
                  <p className="text-sm text-terracotta font-medium">{cb.author}</p>
                  <p className="text-sm text-muted mt-2 leading-relaxed">{cb.summary}</p>

                  <div className="mt-5 pt-4 border-t border-borderPaper">
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      <span className="text-xs font-semibold text-muted">Оцінка:</span>
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setRatingDrafts((prev) => ({ ...prev, [cb.id]: star }))}
                          className={`text-lg ${(ratingDrafts[cb.id] || 5) >= star ? 'text-terracotta' : 'text-borderPaper'}`}
                        >
                          ★
                        </button>
                      ))}
                    </div>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={reviewDrafts[cb.id] || ''}
                        onChange={(e) => setReviewDrafts((prev) => ({ ...prev, [cb.id]: e.target.value }))}
                        placeholder={t.writeReviewPh}
                        className="flex-1 px-3.5 py-2 text-sm bg-paper border border-borderPaper rounded-lg focus:outline-none"
                      />
                      <button
                        onClick={() => {
                          const txt = (reviewDrafts[cb.id] || '').trim();
                          if (!txt) return;
                          onPostReview(cb.id, txt, ratingDrafts[cb.id] || 5);
                          setReviewDrafts((prev) => ({ ...prev, [cb.id]: '' }));
                        }}
                        className="bg-ink hover:bg-terracotta text-paper text-sm font-medium px-4 py-2 rounded-lg transition"
                      >
                        {t.publishReviewBtn}
                      </button>
                    </div>
                  </div>

                  <div className="mt-4 space-y-2.5">
                    {cb.reviews.map((rev) => (
                      <div key={rev.id} className="bg-paper border border-borderPaper rounded-xl p-3 text-sm flex justify-between gap-3">
                        <div>
                          <div className="flex items-center gap-2 text-xs mb-1">
                            <span className="font-bold text-ink">{rev.userName}</span>
                            <span className="text-terracotta">{'★'.repeat(rev.rating)}</span>
                            <span className="text-muted">· {rev.date}</span>
                          </div>
                          <p className="text-ink/90">{rev.text}</p>
                        </div>
                        {isAdmin && (
                          <button
                            onClick={() => onDeleteReview(cb.id, rev.id)}
                            className="text-xs text-terracotta hover:underline shrink-0"
                          >
                            {t.deleteListing}
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
