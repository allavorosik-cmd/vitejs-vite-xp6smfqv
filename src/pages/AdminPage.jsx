import React from 'react';
import { ADMIN_EMAIL } from '../data/mockData';

export default function AdminPage({ t, users, books, onDeleteUser, onDeleteBook }) {
  return (
    <div className="space-y-8">
      <div className="bg-ink text-paper rounded-2xl p-6 sm:p-8 shadow-md">
        <div className="inline-block bg-terracotta text-white text-xs font-bold px-3 py-1 rounded-full mb-2">
          ★ {ADMIN_EMAIL}
        </div>
        <h1 className="font-serif text-2xl sm:text-3xl font-bold">{t.adminTitle}</h1>
        <p className="text-paper/75 text-sm mt-1">{t.adminSub}</p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
          <div className="bg-white/10 rounded-xl p-4">
            <div className="text-2xl font-bold">{users.length}</div>
            <div className="text-xs text-paper/70">{t.statUsers}</div>
          </div>
          <div className="bg-white/10 rounded-xl p-4">
            <div className="text-2xl font-bold">{books.length}</div>
            <div className="text-xs text-paper/70">{t.statBooks}</div>
          </div>
          <div className="bg-white/10 rounded-xl p-4">
            <div className="text-2xl font-bold">{books.filter((b) => b.type === 'swap').length}</div>
            <div className="text-xs text-paper/70">{t.statSwaps}</div>
          </div>
          <div className="bg-white/10 rounded-xl p-4">
            <div className="text-2xl font-bold">{books.filter((b) => b.type === 'sell').length}</div>
            <div className="text-xs text-paper/70">{t.statSales}</div>
          </div>
        </div>
      </div>

      <div className="bg-card border border-borderPaper rounded-2xl p-6">
        <h2 className="font-serif text-xl font-bold text-ink mb-4">{t.adminUsersTab} ({users.length})</h2>
        <div className="divide-y divide-borderPaper">
          {users.map((u) => (
            <div key={u.id} className="py-3 flex items-center justify-between gap-3 text-sm">
              <div>
                <span className="font-semibold text-ink">{u.name}</span>
                <span className="text-muted ml-2">({u.email})</span>
                <span className="ml-2 text-xs bg-paper px-2 py-0.5 rounded border border-borderPaper">📍 {u.city}</span>
              </div>
              {u.email.toLowerCase() !== ADMIN_EMAIL.toLowerCase() && (
                <button
                  onClick={() => onDeleteUser(u.id)}
                  className="text-xs text-terracotta font-semibold hover:underline"
                >
                  {t.banUser}
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="bg-card border border-borderPaper rounded-2xl p-6">
        <h2 className="font-serif text-xl font-bold text-ink mb-4">{t.adminBooksTab} ({books.length})</h2>
        <div className="divide-y divide-borderPaper">
          {books.map((b) => (
            <div key={b.id} className="py-3 flex flex-wrap items-center justify-between gap-3 text-sm">
              <div>
                <span className="font-serif font-bold text-ink">{b.title}</span>
                <span className="text-muted"> — {b.author}</span>
                <div className="text-xs text-muted">{b.city} · {b.ownerName}</div>
              </div>
              <button
                onClick={() => onDeleteBook(b.id)}
                className="text-xs bg-terracotta/10 text-terracotta px-3 py-1 rounded-lg font-semibold hover:bg-terracotta hover:text-white transition"
              >
                {t.deleteListing}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
