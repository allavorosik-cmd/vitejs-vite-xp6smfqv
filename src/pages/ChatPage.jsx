import React, { useState } from 'react';
import BookCover from '../components/BookCover';

export default function ChatPage({ t, lang, chats, activeChatId, setActiveChatId, onSendMessage, onConfirmDeal }) {
  const [input, setInput] = useState('');
  const activeChat = chats.find((c) => c.id === activeChatId) || chats[0] || null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim() || !activeChat) return;
    onSendMessage(activeChat.id, input.trim());
    setInput('');
  };

  return (
    <div className="bg-card border border-borderPaper rounded-2xl overflow-hidden shadow-sm grid md:grid-cols-12 min-h-[520px]">
      <div className="md:col-span-4 border-r border-borderPaper bg-paper/50 flex flex-col">
        <div className="p-4 border-b border-borderPaper font-serif font-bold text-lg">{t.navChat}</div>
        {chats.length === 0 ? (
          <div className="p-6 text-sm text-muted text-center my-auto">{t.chatEmpty}</div>
        ) : (
          <div className="divide-y divide-borderPaper overflow-y-auto">
            {chats.map((ch) => (
              <button
                key={ch.id}
                onClick={() => setActiveChatId(ch.id)}
                className={`w-full text-left p-3.5 flex items-center gap-3 transition ${
                  activeChat && activeChat.id === ch.id ? 'bg-sand' : 'hover:bg-sand/40'
                }`}
              >
                <BookCover title={ch.bookTitle} author={ch.bookAuthor} themeId={ch.coverTheme} size="sm" />
                <div className="min-w-0 flex-1">
                  <div className="font-semibold text-sm text-ink truncate">{ch.ownerName}</div>
                  <div className="text-xs text-terracotta font-medium truncate">{ch.bookTitle}</div>
                  <div className="text-xs text-muted truncate mt-0.5">
                    {ch.messages[ch.messages.length - 1]?.text}
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="md:col-span-8 flex flex-col justify-between bg-card">
        {activeChat ? (
          <>
            <div className="p-4 bg-sand/60 border-b border-borderPaper flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <BookCover title={activeChat.bookTitle} author={activeChat.bookAuthor} themeId={activeChat.coverTheme} size="sm" />
                <div>
                  <div className="font-serif font-bold text-base text-ink">{activeChat.bookTitle}</div>
                  <div className="text-xs text-muted">
                    {activeChat.ownerName} ·{' '}
                    {activeChat.bookType === 'swap' ? `${t.wantsInReturn} ${activeChat.bookWant}` : activeChat.bookPrice}
                  </div>
                </div>
              </div>

              {activeChat.confirmed ? (
                <span className="bg-olive text-white text-xs font-semibold px-3 py-1.5 rounded-lg">
                  ✓ {t.dealConfirmedBadge}
                </span>
              ) : (
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => onConfirmDeal(activeChat.id)}
                    className="bg-olive hover:opacity-90 text-white text-xs font-semibold px-3 py-2 rounded-lg transition"
                  >
                    {t.confirmDealBtn}
                  </button>
                  <button
                    onClick={() =>
                      setInput(
                        lang === 'uk'
                          ? 'Давайте зустрінемося завтра о 18:00 біля центральної кав’ярні?'
                          : 'Shall we meet tomorrow at 6 PM near the central coffee shop?'
                      )
                    }
                    className="bg-card border border-borderPaper hover:bg-sand text-ink text-xs font-medium px-3 py-2 rounded-lg transition"
                  >
                    {t.meetBtn}
                  </button>
                </div>
              )}
            </div>

            <div className="flex-1 p-4 space-y-3 overflow-y-auto max-h-[340px]">
              {activeChat.messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.sender === 'system' ? 'items-center' : msg.sender === 'me' ? 'items-end' : 'items-start'
                  }`}
                >
                  {msg.sender === 'system' ? (
                    <span className="bg-olive/15 text-olive text-xs font-semibold px-3 py-1 rounded-full">
                      {msg.text}
                    </span>
                  ) : (
                    <div
                      className={`max-w-[78%] rounded-2xl px-4 py-2.5 text-sm ${
                        msg.sender === 'me'
                          ? 'bg-ink text-paper rounded-br-sm'
                          : 'bg-paper border border-borderPaper text-ink rounded-bl-sm'
                      }`}
                    >
                      <p>{msg.text}</p>
                      <span className="text-[10px] opacity-60 block mt-1 text-right">{msg.time}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="p-3.5 border-t border-borderPaper bg-paper/40 flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t.typeMessagePh}
                className="flex-1 px-3.5 py-2 text-sm bg-card border border-borderPaper rounded-xl focus:outline-none focus:border-terracotta"
              />
              <button
                type="submit"
                className="bg-terracotta hover:bg-terracottaHover text-white text-sm font-medium px-5 py-2 rounded-xl transition"
              >
                {t.sendBtn}
              </button>
            </form>
          </>
        ) : (
          <div className="p-10 text-center text-muted my-auto">{t.chatSelect}</div>
        )}
      </div>
    </div>
  );
}
