import React from 'react';
import { COVER_THEMES } from '../data/mockData';

export default function BookCover({ title, author, themeId, size = 'md' }) {
  const theme = COVER_THEMES.find((t) => t.id === themeId) || COVER_THEMES[0];
  const sizeClasses =
    size === 'sm'
      ? 'w-14 h-20 p-2 text-[9px]'
      : size === 'lg'
      ? 'w-36 h-52 p-4 text-sm'
      : 'w-28 h-40 p-3 text-xs';

  return (
    <div
      style={{ background: theme.bg, color: theme.accent }}
      className={`${sizeClasses} rounded-r-md rounded-l-sm book-spine flex flex-col justify-between select-none shrink-0 relative overflow-hidden border border-black/20`}
    >
      <div className="border-b border-current/25 pb-1 opacity-85 truncate font-medium">
        {author}
      </div>
      <div className="font-serif font-bold leading-snug line-clamp-3 my-auto">
        {title}
      </div>
      <div className="text-[8px] uppercase tracking-widest opacity-60 flex justify-between items-center">
        <span>✦</span>
        <span>BookLoop</span>
      </div>
    </div>
  );
}