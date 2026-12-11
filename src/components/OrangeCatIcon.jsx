import React from 'react';
import { cn } from '../lib/cn';

/**
 * Iconic Orange Cat mark (GitHub Octocat-inspired brand emblem).
 * Designed to stay crisp from 20px up to 96px on dark GitHub canvases.
 */
export const OrangeCatMark = ({ className = 'size-8', decorative = true }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={cn('shrink-0', className)}
    aria-hidden={decorative ? 'true' : undefined}
    role={decorative ? undefined : 'img'}
    aria-label={decorative ? undefined : 'Orange Cat Logo'}
  >
    {/* Outer badge ring */}
    <circle cx="32" cy="32" r="30" fill="#161b22" stroke="#30363d" strokeWidth="2" />
    {/* Ears */}
    <path d="M15 29L13.5 14L26 21Z" fill="#f97316" />
    <path d="M17.2 25.8L16.2 17.5L23.4 21.7Z" fill="#fed7aa" />
    <path d="M49 29L50.5 14L38 21Z" fill="#f97316" />
    <path d="M46.8 25.8L47.8 17.5L40.6 21.7Z" fill="#fed7aa" />
    {/* Head */}
    <ellipse cx="32" cy="36" rx="18.5" ry="15.5" fill="#f97316" />
    {/* Muzzle */}
    <ellipse cx="32" cy="42" rx="10.5" ry="6.8" fill="#ffedd5" />
    {/* Tabby forehead stripes */}
    <path d="M32 20.8V27" stroke="#c2410c" strokeWidth="2.8" strokeLinecap="round" />
    <path d="M26 22.2L27.8 26.8" stroke="#c2410c" strokeWidth="2.4" strokeLinecap="round" />
    <path d="M38 22.2L36.2 26.8" stroke="#c2410c" strokeWidth="2.4" strokeLinecap="round" />
    {/* Cheek stripes */}
    <path d="M14.8 34.5H19.4" stroke="#c2410c" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M15.8 38.8H19.4" stroke="#c2410c" strokeWidth="2" strokeLinecap="round" />
    <path d="M49.2 34.5H44.6" stroke="#c2410c" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M48.2 38.8H44.6" stroke="#c2410c" strokeWidth="2" strokeLinecap="round" />
    {/* Eyes */}
    <circle cx="25" cy="34.2" r="3.1" fill="#0d1117" />
    <circle cx="39" cy="34.2" r="3.1" fill="#0d1117" />
    <circle cx="26" cy="33.1" r="1.1" fill="#f0f6fc" />
    <circle cx="40" cy="33.1" r="1.1" fill="#f0f6fc" />
    {/* Nose & Smile */}
    <path d="M29.8 39H34.2L32 41.7Z" fill="#ea580c" />
    <path d="M32 41.7C32 43.6 30 44.5 28.4 43.5" stroke="#9a3412" strokeWidth="1.7" strokeLinecap="round" />
    <path d="M32 41.7C32 43.6 34 44.5 35.6 43.5" stroke="#9a3412" strokeWidth="1.7" strokeLinecap="round" />
  </svg>
);

/**
 * Peeking Orange Tabby Cat mascot perched over the GitHub-style Hero workspace window.
 * Clean geometric SVG illustration with paws gripping the window header bar.
 */
export const OrangeCatPeeking = ({ className = 'w-44 h-28' }) => (
  <svg
    viewBox="0 0 220 132"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={cn('select-none', className)}
    aria-hidden="true"
  >
    {/* Tail curling behind on right */}
    <path
      d="M174 114C194 110 206 94 202 74C199 60 187 56 182 65C178 72 184 82 190 80"
      stroke="#ea580c"
      strokeWidth="12"
      strokeLinecap="round"
    />
    <path
      d="M196 68L202 72M191 84L198 86"
      stroke="#9a3412"
      strokeWidth="3"
      strokeLinecap="round"
    />

    {/* Body shoulders */}
    <path
      d="M52 124C54 96 76 80 110 80C144 80 166 96 168 124H52Z"
      fill="#ea580c"
    />
    {/* Chest fur */}
    <ellipse cx="110" cy="112" rx="26" ry="16" fill="#ffedd5" />

    {/* Left Ear */}
    <path d="M64 56L56 16L92 34Z" fill="#f97316" />
    <path d="M68 48L63 25L84 36Z" fill="#fed7aa" />
    {/* Right Ear */}
    <path d="M156 56L164 16L128 34Z" fill="#f97316" />
    <path d="M152 48L157 25L136 36Z" fill="#fed7aa" />

    {/* Head */}
    <ellipse cx="110" cy="68" rx="48" ry="39" fill="#f97316" />

    {/* Tabby Forehead Stripes (classic ginger M) */}
    <path d="M110 30V45" stroke="#c2410c" strokeWidth="5.5" strokeLinecap="round" />
    <path d="M94 33L99 45" stroke="#c2410c" strokeWidth="4.8" strokeLinecap="round" />
    <path d="M126 33L121 45" stroke="#c2410c" strokeWidth="4.8" strokeLinecap="round" />

    {/* Side cheek tabby marks */}
    <path d="M64 64H76M66 74H77" stroke="#c2410c" strokeWidth="4" strokeLinecap="round" />
    <path d="M156 64H144M154 74H143" stroke="#c2410c" strokeWidth="4" strokeLinecap="round" />

    {/* Muzzle */}
    <ellipse cx="110" cy="83" rx="26" ry="16" fill="#ffedd5" />

    {/* Analyst Round Glasses Frame (subtle dark GitHub slate) */}
    <circle cx="91" cy="64" r="13" fill="#0d1117" fillOpacity="0.12" stroke="#30363d" strokeWidth="3" />
    <circle cx="129" cy="64" r="13" fill="#0d1117" fillOpacity="0.12" stroke="#30363d" strokeWidth="3" />
    <path d="M104 64H116" stroke="#30363d" strokeWidth="3" strokeLinecap="round" />

    {/* Eyes */}
    <circle cx="91" cy="64" r="6.2" fill="#0d1117" />
    <circle cx="129" cy="64" r="6.2" fill="#0d1117" />
    <circle cx="93.2" cy="61.6" r="2.2" fill="#f0f6fc" />
    <circle cx="131.2" cy="61.6" r="2.2" fill="#f0f6fc" />
    <circle cx="89" cy="66.5" r="1" fill="#fb923c" />
    <circle cx="127" cy="66.5" r="1" fill="#fb923c" />

    {/* Nose */}
    <path d="M104 76H116L110 82.5Z" fill="#ea580c" />

    {/* Mouth */}
    <path d="M110 82.5C110 87 105 89 101.5 86.5" stroke="#9a3412" strokeWidth="2.8" strokeLinecap="round" />
    <path d="M110 82.5C110 87 115 89 118.5 86.5" stroke="#9a3412" strokeWidth="2.8" strokeLinecap="round" />

    {/* Whiskers */}
    <path d="M74 79L48 75M74 85L48 87" stroke="#fdba74" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M146 79L172 75M146 85L172 87" stroke="#fdba74" strokeWidth="2.2" strokeLinecap="round" />

    {/* Collar with GitHub green tag */}
    <path d="M84 103C96 108 124 108 136 103" stroke="#161b22" strokeWidth="6" strokeLinecap="round" />
    <circle cx="110" cy="108" r="4.5" fill="#238636" stroke="#f0f6fc" strokeWidth="1.5" />

    {/* Paws gripping the top edge of the code window */}
    <rect x="52" y="108" width="26" height="18" rx="9" fill="#fb923c" stroke="#c2410c" strokeWidth="2" />
    <path d="M61 114V124M69 114V124" stroke="#c2410c" strokeWidth="2" strokeLinecap="round" />

    <rect x="142" y="108" width="26" height="18" rx="9" fill="#fb923c" stroke="#c2410c" strokeWidth="2" />
    <path d="M151 114V124M159 114V124" stroke="#c2410c" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export default OrangeCatMark;
