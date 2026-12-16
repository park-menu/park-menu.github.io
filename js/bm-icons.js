/* أيقونات بيلاميا (خطوط بلون البراند) */
const L = (d) => `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
export const BM_ICONS = {
  snow: L('<path d="M16 3v26M4.7 9.5l22.6 13M4.7 22.5l22.6-13"/><path d="M12.5 5.5L16 8l3.5-2.5M12.5 26.5L16 24l3.5 2.5M5 14l3.5 2L8 20M27 14l-3.5 2 .5 4M5 18l3.5-2M27 18l-3.5-2"/>'),
  cup: L('<path d="M6 13h16v6a7 7 0 0 1-7 7h-2a7 7 0 0 1-7-7z"/><path d="M22 15h2a3 3 0 0 1 0 6h-2.5"/><path d="M11 4c-1 1.5 1 2.5 0 4M15 4c-1 1.5 1 2.5 0 4M19 4c-1 1.5 1 2.5 0 4"/><path d="M5 29h19"/>'),
  tea: L('<path d="M6 12h16v7a7 7 0 0 1-7 7h-2a7 7 0 0 1-7-7z"/><path d="M22 14h2a3 3 0 0 1 0 6h-2.5"/><path d="M14 5v9"/><rect x="12" y="14" width="4" height="4" rx="1"/>'),
  iced: L('<path d="M8 9h16l-2 19H10z"/><path d="M17 9l3-6"/><rect x="12" y="13" width="4" height="4" rx="1"/><rect x="16" y="18" width="4" height="4" rx="1"/><rect x="12" y="21" width="3.5" height="3.5" rx="1"/>'),
  water: L('<path d="M13 3h6v4l2 3v17a2 2 0 0 1-2 2h-6a2 2 0 0 1-2-2V10l2-3z"/><path d="M11 15h10M11 22h10"/>'),
  croissant: L('<path d="M4 20c2-8 8-12 12-12s10 4 12 12c-3-1-5-1-7 1-2-3-3-4-5-4s-3 1-5 4c-2-2-4-2-7-1z"/><path d="M11 14l2 7M21 14l-2 7M16 11v9"/>'),
  donut: L('<circle cx="16" cy="16" r="11"/><circle cx="16" cy="16" r="4"/><path d="M8 11l2 1M22 9l-1 2M24 18l-2 0M11 22l1-2M18 24l-1-2"/>'),
  cake: L('<path d="M7 16h18l-2 11H9z"/><path d="M6 16a10 7 0 0 1 20 0"/><circle cx="16" cy="6" r="2"/><path d="M12 19v5M16 19v5M20 19v5"/>'),
  crepe: L('<path d="M4 8l24 3-17 17z"/><path d="M10 12c2 1 3 3 2 5M17 13c1 2 0 4-2 5"/><circle cx="20" cy="9" r="2"/><circle cx="14" cy="8.5" r="1.6"/>'),
  pancake: L('<ellipse cx="16" cy="25" rx="11" ry="3"/><path d="M6 21c0 2 4 3 10 3s10-1 10-3M6 17c0 2 4 3 10 3s10-1 10-3M6 13c0 2 4 3 10 3s10-1 10-3"/><ellipse cx="16" cy="13" rx="10" ry="3"/><path d="M14 9c0-3 4-3 4 0"/>'),
  juice: L('<path d="M8 10h16l-2 18H10z"/><path d="M8 15h16"/><circle cx="21" cy="8" r="4"/><path d="M14 10l4-7"/>'),
  shake: L('<path d="M9 12h14l-2 16H11z"/><path d="M8 12a8 5 0 0 1 16 0z"/><path d="M18 7l3-5"/><path d="M12 17h8M12.5 22h7"/>'),
  toast: L('<path d="M7 27V14a6 6 0 0 1 3-11h12a6 6 0 0 1 3 11v13z"/><path d="M11 17l4 4M15 14l6 6M11 22l3 3"/>'),
  sandwich: L('<path d="M4 15c0-5 5-8 12-8s12 3 12 8z"/><path d="M3 19c3 0 3 2 6 2s3-2 7-2 3 2 7 2 3-2 6-2"/><path d="M4 24h24c0 2-2 3-4 3H8c-2 0-4-1-4-3z"/>'),
  egg: L('<path d="M7 18c-3-5 2-12 9-12 6 0 12 4 10 10-1 4-1 7-5 9-5 2-11 0-14-7z"/><circle cx="16" cy="16" r="4.5"/>'),
  breakfast: L('<circle cx="16" cy="16" r="12"/><circle cx="16" cy="16" r="8"/><path d="M13 14c1-2 5-2 6 1"/>'),
};
