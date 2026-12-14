/* أيقونات الأقسام */
const sv = b => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${b}</svg>`;
export const ICONS = {
  offers: sv('<path d="M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1.5" fill="currentColor"/><path d="M10 15l5-5"/>'),
  pizza: sv('<path d="M12 21.5 2.6 7.2C5 4.5 8.3 3 12 3s7 1.5 9.4 4.2z"/><path d="M4.6 10.2C6.8 8.8 9.3 8 12 8s5.2.8 7.4 2.2"/><circle cx="10" cy="12" r="1.3" fill="currentColor"/><circle cx="14.2" cy="14.3" r="1.3" fill="currentColor"/><circle cx="11.6" cy="17" r="1" fill="currentColor"/>'),
  half: sv('<rect x="1.5" y="7.5" width="21" height="9" rx="4.5"/><path d="M8.5 7.5v9M15.5 7.5v9"/><circle cx="5" cy="12" r=".9" fill="currentColor"/><circle cx="12" cy="11" r=".9" fill="currentColor"/><circle cx="12" cy="13.6" r=".9" fill="currentColor"/><circle cx="19" cy="12" r=".9" fill="currentColor"/>'),
  chicken: sv('<ellipse cx="15.2" cy="8.8" rx="6.3" ry="4.8" transform="rotate(-45 15.2 8.8)"/><path d="M11 13l-4.4 4.4"/><circle cx="4.9" cy="17.3" r="1.7"/><circle cx="6.7" cy="19.1" r="1.7"/><path d="M14 6.5c1.2-.4 2.6 0 3.5 1"/>'),
  pastry: sv('<path d="M2.5 16a9.5 9.5 0 0 1 19 0z"/><path d="M5.3 11.3l1 .7M8.2 8.6l.6 1M12 7.4v1.2M15.8 8.6l-.6 1M18.7 11.3l-1 .7"/><path d="M3 19.5h18"/>'),
  extras: sv('<path d="M5 10h14l-2 11H7z"/><path d="M7.5 10V5M10.5 10V3.5M13.5 10V4.5M16.5 10V6"/><path d="M9.5 15.5a2.5 2.5 0 0 0 5 0"/>')
};
