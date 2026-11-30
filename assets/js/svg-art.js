/* Original Inline SVG Artwork for Tin Hoc 4 - Bai 6 (Zero third-party clipart copyright risk) */
(function (global) {
  'use strict';

  const AVATARS = {
    an: {
      name: 'Bạn An',
      role: 'Đội trưởng thông thái',
      color: '#2563EB',
      svg: `<svg viewBox="0 0 96 112" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <ellipse cx="48" cy="105" rx="22" ry="5" fill="#CBD5E1"/>
        <rect x="28" y="64" width="40" height="28" rx="12" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.5"/>
        <path d="M40 65 L48 77 L56 65 Z" fill="#DC2626"/>
        <path d="M48 75 L44 88 L52 88 Z" fill="#DC2626"/>
        <rect x="33" y="88" width="12" height="14" rx="5" fill="#1D4ED8"/>
        <rect x="51" y="88" width="12" height="14" rx="5" fill="#1D4ED8"/>
        <circle cx="48" cy="40" r="24" fill="#FDE1C3" stroke="#1E293B" stroke-width="2.5"/>
        <path d="M24 38 C24 20 35 12 49 12 C63 12 73 21 72 37 C66 28 57 25 48 25 C38 25 30 29 24 38Z" fill="#3B2314"/>
        <circle cx="39" cy="41" r="3.4" fill="#1E293B"/>
        <circle cx="57" cy="41" r="3.4" fill="#1E293B"/>
        <circle cx="40.2" cy="39.8" r="1.2" fill="#FFFFFF"/>
        <circle cx="58.2" cy="39.8" r="1.2" fill="#FFFFFF"/>
        <circle cx="33" cy="48" r="3.5" fill="#FCA5A5" opacity="0.6"/>
        <circle cx="63" cy="48" r="3.5" fill="#FCA5A5" opacity="0.6"/>
        <path d="M41 51 Q48 57 55 51" stroke="#1E293B" stroke-width="2.5" stroke-linecap="round"/>
      </svg>`
    },
    lan: {
      name: 'Bạn Lan',
      role: 'Nhà thám hiểm sáng tạo',
      color: '#D97706',
      svg: `<svg viewBox="0 0 96 112" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <ellipse cx="48" cy="105" rx="22" ry="5" fill="#CBD5E1"/>
        <circle cx="71" cy="28" r="10" fill="#451A03"/>
        <circle cx="67" cy="26" r="4" fill="#F59E0B"/>
        <path d="M27 72 C27 65 36 63 48 63 C60 63 69 65 69 72 L73 94 L23 94 Z" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.5"/>
        <path d="M26 83 L70 83 L73 95 L23 95 Z" fill="#2563EB"/>
        <path d="M40 64 L48 75 L56 64 Z" fill="#DC2626"/>
        <rect x="35" y="95" width="9" height="8" rx="4" fill="#1E293B"/>
        <rect x="52" y="95" width="9" height="8" rx="4" fill="#1E293B"/>
        <circle cx="48" cy="40" r="24" fill="#FDE1C3" stroke="#1E293B" stroke-width="2.5"/>
        <path d="M24 41 C23 20 35 12 48 12 C62 12 72 21 72 40 C65 30 57 26 48 26 C38 26 31 30 24 41Z" fill="#451A03"/>
        <circle cx="39" cy="42" r="3.4" fill="#1E293B"/>
        <circle cx="57" cy="42" r="3.4" fill="#1E293B"/>
        <circle cx="40.2" cy="40.8" r="1.2" fill="#FFFFFF"/>
        <circle cx="58.2" cy="40.8" r="1.2" fill="#FFFFFF"/>
        <circle cx="33" cy="48" r="3.8" fill="#FB7185" opacity="0.55"/>
        <circle cx="63" cy="48" r="3.8" fill="#FB7185" opacity="0.55"/>
        <path d="M41 51 Q48 58 55 51" stroke="#1E293B" stroke-width="2.5" stroke-linecap="round"/>
      </svg>`
    },
    minh: {
      name: 'Bạn Minh',
      role: 'Hiệp sĩ công nghệ',
      color: '#15803D',
      svg: `<svg viewBox="0 0 96 112" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <ellipse cx="48" cy="105" rx="22" ry="5" fill="#CBD5E1"/>
        <rect x="28" y="64" width="40" height="28" rx="12" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.5"/>
        <path d="M40 65 L48 77 L56 65 Z" fill="#DC2626"/>
        <path d="M48 75 L44 88 L52 88 Z" fill="#DC2626"/>
        <rect x="33" y="88" width="12" height="14" rx="5" fill="#0F766E"/>
        <rect x="51" y="88" width="12" height="14" rx="5" fill="#0F766E"/>
        <circle cx="48" cy="40" r="24" fill="#FDE1C3" stroke="#1E293B" stroke-width="2.5"/>
        <path d="M23 36 C21 20 33 10 48 11 C64 11 75 20 73 36 C68 27 60 22 48 22 C37 22 29 27 23 36Z" fill="#1E293B"/>
        <circle cx="39" cy="42" r="8" fill="#E0F2FE" fill-opacity="0.5" stroke="#1E293B" stroke-width="2.4"/>
        <circle cx="57" cy="42" r="8" fill="#E0F2FE" fill-opacity="0.5" stroke="#1E293B" stroke-width="2.4"/>
        <line x1="47" y1="42" x2="49" y2="42" stroke="#1E293B" stroke-width="2.4"/>
        <circle cx="39" cy="42" r="2.8" fill="#1E293B"/>
        <circle cx="57" cy="42" r="2.8" fill="#1E293B"/>
        <path d="M42 53 Q48 58 54 53" stroke="#1E293B" stroke-width="2.5" stroke-linecap="round"/>
      </svg>`
    }
  };

  /* Friendly companion mascot: Robot Bíp-Bíp with 3 moods (happy, cheer, encourage) */
  function mascotSvg(mood) {
    const eyes = mood === 'cheer'
      ? `<path d="M28 42 L33 37 L38 42" stroke="#FDE047" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
         <path d="M50 42 L55 37 L60 42" stroke="#FDE047" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>`
      : mood === 'encourage'
      ? `<circle cx="33" cy="41" r="4" fill="#38BDF8"/><circle cx="55" cy="41" r="4" fill="#38BDF8"/>
         <circle cx="34.5" cy="39.5" r="1.4" fill="#FFFFFF"/><circle cx="56.5" cy="39.5" r="1.4" fill="#FFFFFF"/>`
      : `<circle cx="33" cy="41" r="4.2" fill="#38BDF8"/><circle cx="55" cy="41" r="4.2" fill="#38BDF8"/>
         <circle cx="34.5" cy="39.5" r="1.5" fill="#FFFFFF"/><circle cx="56.5" cy="39.5" r="1.5" fill="#FFFFFF"/>`;

    const mouth = mood === 'cheer'
      ? `<path d="M36 50 Q44 59 52 50 Z" fill="#FDE047"/>`
      : mood === 'encourage'
      ? `<path d="M38 52 Q44 55 50 52" stroke="#93C5FD" stroke-width="3" stroke-linecap="round"/>`
      : `<path d="M36 50 Q44 57 52 50" stroke="#38BDF8" stroke-width="3" stroke-linecap="round"/>`;

    return `<svg viewBox="0 0 88 92" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <line x1="44" y1="8" x2="44" y2="20" stroke="#2563EB" stroke-width="4" stroke-linecap="round"/>
      <circle cx="44" cy="8" r="6" fill="#F59E0B" stroke="#FFFFFF" stroke-width="2"/>
      <rect x="8" y="34" width="10" height="20" rx="5" fill="#38BDF8" stroke="#1E293B" stroke-width="2.5"/>
      <rect x="70" y="34" width="10" height="20" rx="5" fill="#38BDF8" stroke="#1E293B" stroke-width="2.5"/>
      <rect x="16" y="20" width="56" height="46" rx="18" fill="#2563EB" stroke="#1E293B" stroke-width="2.5"/>
      <rect x="22" y="28" width="44" height="31" rx="12" fill="#0F172A"/>
      ${eyes}
      ${mouth}
      <circle cx="27" cy="49" r="3" fill="#FB7185" opacity="0.65"/>
      <circle cx="61" cy="49" r="3" fill="#FB7185" opacity="0.65"/>
      <rect x="26" y="68" width="36" height="18" rx="9" fill="#60A5FA" stroke="#1E293B" stroke-width="2.5"/>
      <circle cx="44" cy="77" r="4.5" fill="#FDE047"/>
    </svg>`;
  }

  /* Playful illustrated icon for each of the 5 Adventure Stations */
  function stationIconSvg(id) {
    const map = {
      1: `<svg viewBox="0 0 56 56" fill="none" aria-hidden="true"><rect width="56" height="56" rx="16" fill="#DBEAFE"/><rect x="11" y="16" width="34" height="24" rx="6" fill="#2563EB"/><path d="M11 24 H45" stroke="#FFFFFF" stroke-width="2.5"/><circle cx="21" cy="32" r="4" fill="#4ADE80"/><circle cx="35" cy="32" r="4" fill="#FACC15"/><path d="M21 16 V13 C21 10 35 10 35 13 V16" stroke="#1D4ED8" stroke-width="3" stroke-linecap="round"/></svg>`,
      2: `<svg viewBox="0 0 56 56" fill="none" aria-hidden="true"><rect width="56" height="56" rx="16" fill="#FEF3C7"/><rect x="8" y="17" width="40" height="24" rx="7" fill="#F59E0B" stroke="#B45309" stroke-width="2"/><rect x="13" y="22" width="6" height="5" rx="1.5" fill="#FFFFFF"/><rect x="21" y="22" width="6" height="5" rx="1.5" fill="#FFFFFF"/><rect x="29" y="22" width="6" height="5" rx="1.5" fill="#FFFFFF"/><rect x="37" y="22" width="6" height="5" rx="1.5" fill="#FFFFFF"/><rect x="17" y="31" width="22" height="5" rx="2" fill="#FFFFFF"/></svg>`,
      3: `<svg viewBox="0 0 56 56" fill="none" aria-hidden="true"><rect width="56" height="56" rx="16" fill="#DCFCE7"/><path d="M28 10 L44 16 V28 C44 37 37 44 28 47 C19 44 12 37 12 28 V16 L28 10 Z" fill="#16A34A" stroke="#14532D" stroke-width="2"/><path d="M21 28 L26 33 L36 22" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
      4: `<svg viewBox="0 0 56 56" fill="none" aria-hidden="true"><rect width="56" height="56" rx="16" fill="#E0F2FE"/><rect x="12" y="24" width="32" height="20" rx="4" fill="#FDE047" stroke="#B45309" stroke-width="2"/><polygon points="28,11 46,24 10,24" fill="#EF4444" stroke="#991B1B" stroke-width="2"/><rect x="23" y="32" width="10" height="12" rx="2" fill="#78350F"/><circle cx="28" cy="20" r="3" fill="#FFFFFF"/></svg>`,
      5: `<svg viewBox="0 0 56 56" fill="none" aria-hidden="true"><rect width="56" height="56" rx="16" fill="#FCE7F3"/><path d="M18 14 H38 V26 C38 32 33 36 28 36 C23 36 18 32 18 26 V14 Z" fill="#F59E0B" stroke="#B45309" stroke-width="2"/><path d="M18 18 H12 C12 24 15 27 18 27 M38 18 H44 C44 24 41 27 38 27" stroke="#B45309" stroke-width="2.5" stroke-linecap="round"/><rect x="25" y="36" width="6" height="6" fill="#B45309"/><rect x="19" y="42" width="18" height="4" rx="2" fill="#D97706"/></svg>`
    };
    return map[id] || map[1];
  }

  function sunSvg() {
    return `<svg viewBox="0 0 84 84" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g class="th4-sun-rays" stroke="#F59E0B" stroke-width="4" stroke-linecap="round">
        <line x1="42" y1="4" x2="42" y2="14"/><line x1="42" y1="70" x2="42" y2="80"/>
        <line x1="4" y1="42" x2="14" y2="42"/><line x1="70" y1="42" x2="80" y2="42"/>
        <line x1="15" y1="15" x2="22" y2="22"/><line x1="62" y1="62" x2="69" y2="69"/>
        <line x1="69" y1="15" x2="62" y2="22"/><line x1="22" y1="62" x2="15" y2="69"/>
      </g>
      <circle cx="42" cy="42" r="22" fill="#FDE047" stroke="#F59E0B" stroke-width="3"/>
      <circle cx="35" cy="39" r="2.6" fill="#78350F"/><circle cx="49" cy="39" r="2.6" fill="#78350F"/>
      <circle cx="31" cy="45" r="3" fill="#FB923C" opacity="0.5"/><circle cx="53" cy="45" r="3" fill="#FB923C" opacity="0.5"/>
      <path d="M36 47 Q42 53 48 47" stroke="#78350F" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`;
  }

  function treeSvg() {
    return `<svg viewBox="0 0 60 88" fill="none" aria-hidden="true">
      <rect x="25" y="56" width="10" height="28" rx="4" fill="#92400E"/>
      <circle cx="30" cy="42" r="22" fill="#22C55E" stroke="#15803D" stroke-width="2.5"/>
      <circle cx="20" cy="32" r="14" fill="#4ADE80"/>
      <circle cx="38" cy="28" r="12" fill="#16A34A"/>
      <circle cx="24" cy="44" r="3" fill="#FDE047"/>
      <circle cx="38" cy="46" r="3" fill="#FB7185"/>
    </svg>`;
  }

  function trophySvg() {
    return `<svg viewBox="0 0 96 96" fill="none" aria-hidden="true">
      <circle cx="48" cy="48" r="44" fill="#FEF3C7" stroke="#F59E0B" stroke-width="3" stroke-dasharray="6 5"/>
      <path d="M30 22 H66 V44 C66 55 58 63 48 63 C38 63 30 55 30 44 V22 Z" fill="#FACC15" stroke="#B45309" stroke-width="3"/>
      <path d="M30 29 H20 C20 40 24 46 30 46 M66 29 H76 C76 40 72 46 66 46" stroke="#B45309" stroke-width="3.5" stroke-linecap="round"/>
      <rect x="43" y="63" width="10" height="11" fill="#B45309"/>
      <rect x="32" y="73" width="32" height="8" rx="4" fill="#D97706"/>
      <path d="M48 31 L50.8 36.8 L57 37.6 L52.5 42 L53.6 48.2 L48 45.2 L42.4 48.2 L43.5 42 L39 37.6 L45.2 36.8 Z" fill="#FFFFFF"/>
    </svg>`;
  }

  function appIcon(kind) {
    const map = {
      numbers: `<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="16" fill="#0EA5E9"/><text x="32" y="29" text-anchor="middle" font-size="18" font-weight="800" fill="#FFFFFF" font-family="sans-serif">1 2 3</text><circle cx="24" cy="45" r="8" fill="#F9A8D4"/><circle cx="41" cy="45" r="8" fill="#334155"/><circle cx="22" cy="44" r="1.5" fill="#1E293B"/><circle cx="26" cy="44" r="1.5" fill="#1E293B"/><circle cx="39" cy="44" r="1.5" fill="#FFFFFF"/></svg>`,
      edge: `<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="16" fill="#EFF6FF"/><circle cx="32" cy="32" r="21" fill="#0284C7"/><path d="M16 32 C16 20 26 12 38 14 C48 16 53 26 48 34 C43 40 31 39 29 33 C28 29 32 25 36 27" fill="none" stroke="#34D399" stroke-width="8" stroke-linecap="round"/><circle cx="32" cy="34" r="7" fill="#EFF6FF"/></svg>`,
      photoshop: `<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="16" fill="#1E3A8A"/><rect x="6" y="6" width="52" height="52" rx="11" fill="#0F172A" stroke="#38BDF8" stroke-width="3"/><text x="32" y="41" text-anchor="middle" font-size="25" font-weight="800" fill="#38BDF8" font-family="sans-serif">Ps</text></svg>`,
      typing: `<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="16" fill="#FEE2E2"/><circle cx="32" cy="32" r="22" fill="#EF4444"/><rect x="17" y="23" width="30" height="18" rx="4" fill="#38BDF8"/><rect x="20" y="26" width="5" height="4" rx="1" fill="#FFFFFF"/><rect x="27" y="26" width="5" height="4" rx="1" fill="#FFFFFF"/><rect x="34" y="26" width="5" height="4" rx="1" fill="#FFFFFF"/><rect x="41" y="26" width="3" height="4" rx="1" fill="#FFFFFF"/><rect x="22" y="33" width="20" height="4" rx="1" fill="#FFFFFF"/></svg>`,
      coloring: `<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="16" fill="#F3E8FF" stroke="#7E22CE" stroke-width="3"/><path d="M16 34 C16 21 28 14 40 18 C50 22 52 35 45 44 C39 51 28 48 26 42 C24 38 16 41 16 34Z" fill="#FACC15" stroke="#1E293B" stroke-width="2"/><circle cx="25" cy="27" r="3.5" fill="#EF4444"/><circle cx="34" cy="23" r="3.5" fill="#22C55E"/><circle cx="42" cy="29" r="3.5" fill="#2563EB"/><circle cx="39" cy="39" r="3.5" fill="#9333EA"/></svg>`,
      basicmath: `<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="16" fill="#DBEAFE"/><text x="38" y="24" text-anchor="middle" font-size="14" font-weight="800" fill="#DC2626" font-family="sans-serif">12</text><text x="20" y="34" text-anchor="middle" font-size="15" font-weight="800" fill="#15803D" font-family="sans-serif">+</text><text x="41" y="36" text-anchor="middle" font-size="14" font-weight="800" fill="#DC2626" font-family="sans-serif">8</text><line x1="16" y1="41" x2="49" y2="41" stroke="#15803D" stroke-width="2.5"/><text x="36" y="55" text-anchor="middle" font-size="15" font-weight="800" fill="#DC2626" font-family="sans-serif">20</text></svg>`,
      lacviet: `<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="16" fill="#38BDF8"/><rect x="14" y="13" width="36" height="38" rx="6" fill="#FFFFFF"/><rect x="14" y="13" width="9" height="38" rx="3" fill="#DB2777"/><text x="36" y="37" text-anchor="middle" font-size="14" font-weight="800" fill="#DB2777" font-family="sans-serif">A-Z</text></svg>`,
      scratch: `<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="16" fill="#F97316"/><path d="M14 14 H50 V44 H38 L34 50 H26 L22 44 H14 Z" fill="#FB923C" stroke="#FFFFFF" stroke-width="3"/><text x="32" y="37" text-anchor="middle" font-size="24" font-weight="800" fill="#FFFFFF" font-family="sans-serif">S</text></svg>`,
      unikey: `<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="16" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="2"/><rect x="10" y="12" width="20" height="20" rx="5" fill="#FFFFFF" stroke="#64748B" stroke-width="2"/><text x="20" y="27" text-anchor="middle" font-size="13" font-weight="800" fill="#DC2626" font-family="sans-serif">U</text><rect x="34" y="12" width="20" height="20" rx="5" fill="#FFFFFF" stroke="#64748B" stroke-width="2"/><text x="44" y="27" text-anchor="middle" font-size="13" font-weight="800" fill="#DC2626" font-family="sans-serif">N</text><rect x="22" y="34" width="20" height="20" rx="5" fill="#FFFFFF" stroke="#64748B" stroke-width="2"/><text x="32" y="49" text-anchor="middle" font-size="13" font-weight="800" fill="#1E293B" font-family="sans-serif">K</text></svg>`,
      fastmath: `<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="16" fill="#1E293B"/><text x="32" y="28" text-anchor="middle" font-size="13" font-weight="800" fill="#FACC15" font-family="sans-serif">5 × 4 = ?</text><circle cx="18" cy="45" r="6" fill="#22C55E"/><circle cx="32" cy="45" r="6" fill="#38BDF8"/><circle cx="46" cy="45" r="6" fill="#F97316"/></svg>`,
      tuxpaint: `<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="16" fill="#FFFFFF" stroke="#2563EB" stroke-width="3"/><ellipse cx="32" cy="37" rx="15" ry="18" fill="#1E293B"/><ellipse cx="32" cy="40" rx="9" ry="12" fill="#FFFFFF"/><circle cx="27" cy="25" r="2.2" fill="#FFFFFF"/><circle cx="37" cy="25" r="2.2" fill="#FFFFFF"/><polygon points="28,30 36,30 32,35" fill="#F59E0B"/><path d="M45 43 L54 34" stroke="#DC2626" stroke-width="4" stroke-linecap="round"/></svg>`,
      science: `<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="16" fill="#16A34A"/><circle cx="32" cy="30" r="14" fill="#FDE047"/><path d="M24 44 H40 L44 54 H20 Z" fill="#FFFFFF"/><circle cx="27" cy="28" r="4.5" fill="#FFFFFF" stroke="#1E293B" stroke-width="2"/><circle cx="37" cy="28" r="4.5" fill="#FFFFFF" stroke="#1E293B" stroke-width="2"/><circle cx="27" cy="28" r="1.5" fill="#1E293B"/><circle cx="37" cy="28" r="1.5" fill="#1E293B"/></svg>`
    };
    return map[kind] || map.edge;
  }

  function obstacleSvg(type) {
    if (type === 'log') {
      return `<svg viewBox="0 0 120 56" fill="none" aria-hidden="true">
        <ellipse cx="60" cy="48" rx="54" ry="6" fill="#475569" opacity="0.3"/>
        <rect x="10" y="16" width="96" height="28" rx="12" fill="#78350F" stroke="#451A03" stroke-width="2.5"/>
        <ellipse cx="104" cy="30" rx="8" ry="13" fill="#D97706" stroke="#451A03" stroke-width="2.5"/>
        <ellipse cx="104" cy="30" rx="4" ry="7" fill="#92400E"/>
        <path d="M24 24 H84 M30 34 H76" stroke="#451A03" stroke-width="2" stroke-linecap="round"/>
        <path d="M48 16 Q52 4 64 6" stroke="#15803D" stroke-width="3" stroke-linecap="round"/>
        <ellipse cx="64" cy="7" rx="7" ry="4" fill="#22C55E"/>
      </svg>`;
    }
    if (type === 'rocks') {
      return `<svg viewBox="0 0 120 64" fill="none" aria-hidden="true">
        <ellipse cx="60" cy="56" rx="52" ry="6" fill="#475569" opacity="0.3"/>
        <path d="M16 52 L28 24 L52 18 L68 32 L64 52 Z" fill="#64748B" stroke="#334155" stroke-width="2.5"/>
        <path d="M54 52 L66 14 L92 18 L106 52 Z" fill="#94A3B8" stroke="#334155" stroke-width="2.5"/>
        <path d="M36 54 L48 36 L74 38 L82 54 Z" fill="#CBD5E1" stroke="#334155" stroke-width="2.5"/>
      </svg>`;
    }
    if (type === 'puddle') {
      return `<svg viewBox="0 0 120 56" fill="none" aria-hidden="true">
        <ellipse cx="60" cy="38" rx="50" ry="13" fill="#38BDF8" stroke="#0284C7" stroke-width="2.5"/>
        <ellipse cx="48" cy="35" rx="16" ry="4" fill="#BAE6FD"/>
        <path d="M26 20 L38 8 L50 20 Z" fill="#F59E0B" stroke="#92400E" stroke-width="2"/>
        <rect x="36" y="13" width="3" height="5" fill="#1E293B"/>
      </svg>`;
    }
    return `<svg viewBox="0 0 120 72" fill="none" aria-hidden="true">
      <rect x="14" y="12" width="92" height="54" rx="10" fill="#FEF3C7" stroke="#B45309" stroke-width="3"/>
      <line x1="34" y1="12" x2="34" y2="66" stroke="#D97706" stroke-width="3"/>
      <line x1="60" y1="12" x2="60" y2="66" stroke="#D97706" stroke-width="3"/>
      <line x1="86" y1="12" x2="86" y2="66" stroke="#D97706" stroke-width="3"/>
      <circle cx="60" cy="39" r="14" fill="#2563EB" stroke="#FFFFFF" stroke-width="3"/>
      <text x="60" y="45" text-anchor="middle" font-size="16" font-weight="800" fill="#FFFFFF" font-family="sans-serif">?</text>
    </svg>`;
  }

  function schoolBuildingSvg() {
    return `<svg viewBox="0 0 220 150" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="18" y="64" width="184" height="76" rx="8" fill="#FEF08A" stroke="#B45309" stroke-width="3"/>
      <rect x="74" y="34" width="72" height="106" rx="6" fill="#FDE047" stroke="#B45309" stroke-width="3"/>
      <polygon points="66,38 110,8 154,38" fill="#DC2626" stroke="#991B1B" stroke-width="3"/>
      <line x1="110" y1="2" x2="110" y2="14" stroke="#78350F" stroke-width="3"/>
      <polygon class="th4-flag-wave" points="110,2 134,7 110,13" fill="#EF4444"/>
      <circle cx="110" cy="54" r="12" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.5"/>
      <path d="M110 47 V54 H116" stroke="#1E293B" stroke-width="2.2" stroke-linecap="round"/>
      <rect x="82" y="72" width="56" height="18" rx="4" fill="#2563EB"/>
      <text x="110" y="84" text-anchor="middle" font-size="9" font-weight="800" fill="#FFFFFF" font-family="sans-serif">TIỂU HỌC</text>
      <rect x="94" y="100" width="32" height="40" rx="5" fill="#78350F"/>
      <rect x="30" y="82" width="16" height="18" rx="3" fill="#BAE6FD" stroke="#0369A1" stroke-width="2"/>
      <rect x="52" y="82" width="16" height="18" rx="3" fill="#BAE6FD" stroke="#0369A1" stroke-width="2"/>
      <rect x="30" y="108" width="16" height="18" rx="3" fill="#BAE6FD" stroke="#0369A1" stroke-width="2"/>
      <rect x="52" y="108" width="16" height="18" rx="3" fill="#BAE6FD" stroke="#0369A1" stroke-width="2"/>
      <rect x="152" y="82" width="16" height="18" rx="3" fill="#BAE6FD" stroke="#0369A1" stroke-width="2"/>
      <rect x="174" y="82" width="16" height="18" rx="3" fill="#BAE6FD" stroke="#0369A1" stroke-width="2"/>
      <rect x="152" y="108" width="16" height="18" rx="3" fill="#BAE6FD" stroke="#0369A1" stroke-width="2"/>
      <rect x="174" y="108" width="16" height="18" rx="3" fill="#BAE6FD" stroke="#0369A1" stroke-width="2"/>
    </svg>`;
  }

  function starSvg(filled) {
    return `<svg class="th4-star-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.4l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.2l-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9L12 2.4z" fill="${filled ? '#F59E0B' : '#E2E8F0'}" stroke="${filled ? '#B45309' : '#94A3B8'}" stroke-width="1.5" stroke-linejoin="round"/></svg>`;
  }

  global.TH4Art = {
    AVATARS,
    mascotSvg,
    stationIconSvg,
    sunSvg,
    treeSvg,
    trophySvg,
    appIcon,
    obstacleSvg,
    schoolBuildingSvg,
    starSvg
  };
})(window);
