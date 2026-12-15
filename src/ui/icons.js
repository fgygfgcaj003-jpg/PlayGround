// Minimal inline SVG icon set (stroke-based, currentColor).
const P = (body, extra = '') => `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${body}</svg>`;

export const ICONS = {
  cursor: P('<path d="M5 3l6.5 16 2.2-6.3L20 10.5z"/><path d="M13.7 12.7L19 18"/>'),
  road: P('<path d="M7 21L10 3"/><path d="M17 21L14 3"/><path d="M12 5v3M12 11v3M12 17v2"/>'),
  lanes: P('<path d="M4 21L8 3M20 21L16 3"/><path d="M12 4v16" stroke-dasharray="2.4 2.4"/><path d="M5 12h9M11 9l3 3-3 3"/>'),
  bridge: P('<path d="M2 17h20"/><path d="M4 17V9M20 17V9"/><path d="M4 12c5-5 11-5 16 0"/><path d="M8 12v5M12 10v7M16 12v5"/><path d="M2 20h20"/>'),
  interchange: P('<circle cx="12" cy="12" r="4"/><path d="M12 2v6M12 16v6M2 12h6M16 12h6"/><path d="M9 5l3 3 3-3M9 19l3-3 3 3"/>'),
  bulldoze: P('<path d="M3 17h18v3H3z"/><path d="M6 17V9h7l2 4h3l2 4"/><path d="M9 9V5h4v4"/><circle cx="7" cy="20" r="1.6"/><circle cx="17" cy="20" r="1.6"/>'),
  signal: P('<rect x="8" y="2.5" width="8" height="17" rx="2.5"/><circle cx="12" cy="7" r="1.3" fill="currentColor"/><circle cx="12" cy="11.3" r="1.3"/><circle cx="12" cy="15.6" r="1.3"/><path d="M12 19.5V22"/>'),
  speed40: P('<circle cx="12" cy="12" r="9"/><text x="12" y="15.3" text-anchor="middle" font-size="7.2" font-weight="800" fill="currentColor" stroke="none" font-family="Arial, sans-serif">40</text>'),
  main: P('<path d="M12 2.8l8.5 9.2-8.5 9.2-8.5-9.2z"/><path d="M12 7v10M9 10l3-3 3 3"/>'),
  cottage: P('<path d="M3.5 11.5L12 4l8.5 7.5"/><path d="M5.5 10v10h13V10"/><path d="M10 20v-5.5h4V20"/><path d="M15.5 6.5V4h2v4"/>'),
  townhouse: P('<path d="M4 21V9l8-5 8 5v12"/><path d="M4 21h16"/><path d="M8 21v-5h3v5M13 21v-5h3v5"/><path d="M8 11h2.5M13.5 11H16M10.5 8h3"/>'),
  three: P('<path d="M5 21V6.5L12 3l7 3.5V21z"/><path d="M3 21h18"/><path d="M8.5 9h2M13.5 9h2M8.5 13h2M13.5 13h2M10 21v-4h4v4"/>'),
  panel: P('<path d="M4 21V4h16v17z"/><path d="M2.5 21h19"/><path d="M8 7h2M14 7h2M8 11h2M14 11h2M8 15h2M14 15h2"/><path d="M10.5 21v-3h3v3"/>'),
  stalin: P('<path d="M6 21V10h4V5h4v5h4v11z"/><path d="M3 21h18"/><path d="M12 5V2M10.5 7.5h3M8 13h1.5M14.5 13H16M8 17h1.5M14.5 17H16"/>'),
  metropolis: P('<path d="M7 21V8h6v13"/><path d="M13 21V3h5v18"/><path d="M3 21h19"/><path d="M9.5 11v1.5M9.5 15v1.5M15.5 6.5v1.5M15.5 10.5V12M15.5 14.5V16"/><path d="M13 5L10.5 8"/>'),
  shop: P('<path d="M4 9.5L6 4h12l2 5.5"/><path d="M4 9.5h16V20H4z"/><path d="M4 9.5c0 1.5 1.1 2.5 2.7 2.5S9.2 11 9.2 9.5c0 1.5 1.2 2.5 2.8 2.5s2.8-1 2.8-2.5c0 1.5 1.2 2.5 2.8 2.5S20 11 20 9.5"/><path d="M9 20v-5.5h6V20"/>'),
  farm: P('<path d="M3 21V10l5-4 5 4v11z"/><path d="M13 21V7c0-2 1.5-3.5 3.5-3.5S20 5 20 7v14"/><path d="M3 21h18"/><path d="M7.5 21v-5h3v5"/><path d="M6 9.5h5M15.5 8h3M15.5 12h3"/>'),
  factory: P('<path d="M3 21V11l5 3V11l5 3V8l4 3V4h4v17z"/><path d="M3 21h18"/><path d="M7 17h2M11 17h2M16 17h2"/><path d="M18.5 2V1"/>'),
  busstop: P('<rect x="4" y="5" width="16" height="12" rx="2.5"/><path d="M4 11h16"/><circle cx="8" cy="17" r="1.8"/><circle cx="16" cy="17" r="1.8"/><path d="M7 8h2M11 8h2M15 8h2"/>'),
  money: P('<circle cx="12" cy="12" r="9"/><path d="M9.5 7.5L12 11.5l2.5-4M9 12.5h6M9 15h6M12 11.5V18"/>'),
  people: P('<circle cx="9" cy="8" r="3.2"/><path d="M2.8 20c0-3.4 2.8-5.8 6.2-5.8s6.2 2.4 6.2 5.8"/><circle cx="17" cy="9" r="2.4"/><path d="M16.8 14.6c2.8.2 4.6 2.2 4.6 5.2"/>'),
  car: P('<path d="M3 16.5l1.5-4.8L7 8h10l2.5 3.7L21 16.5v2h-2.2a2 2 0 01-4 0H9.2a2 2 0 01-4 0H3z"/><path d="M5 12h14M7.5 8.5L6 12M16.5 8.5L18 12"/>'),
  bus: P('<rect x="3.5" y="3.5" width="17" height="14" rx="2.5"/><path d="M3.5 10h17"/><path d="M7 7h2.5M14.5 7H17"/><circle cx="7.5" cy="17.5" r="1.8"/><circle cx="16.5" cy="17.5" r="1.8"/><path d="M5 21h14"/>'),
  flow: P('<path d="M4 17a8 8 0 1116 0"/><path d="M12 13l4-4"/><circle cx="12" cy="13" r="1.5" fill="currentColor"/><path d="M4 20h16"/>'),
  jam: P('<path d="M12 3l9.5 17h-19z"/><path d="M12 9.5v4.5M12 17.2v.3"/>'),
  save: P('<path d="M5 3.5h11l3 3V20.5H5z"/><path d="M8 3.5v5h7v-5M8 20.5v-6h8v6"/>'),
  menu: P('<path d="M4 7h16M4 12h16M4 17h16"/>'),
  home: P('<path d="M3.5 11.5L12 4l8.5 7.5"/><path d="M5.5 10v10h13V10"/><path d="M10 20v-5h4v5"/>'),
  pause: P('<rect x="6" y="4.5" width="4" height="15" rx="1" fill="currentColor"/><rect x="14" y="4.5" width="4" height="15" rx="1" fill="currentColor"/>'),
  play: P('<path d="M7 4.5l12 7.5-12 7.5z" fill="currentColor"/>'),
  fast: P('<path d="M3 5l8 7-8 7zM12 5l8 7-8 7z" fill="currentColor" stroke="none"/>'),
  close: P('<path d="M6 6l12 12M18 6L6 18"/>'),
  trash: P('<path d="M4 7h16M9.5 7V4.5h5V7M6.5 7l1 13h9l1-13"/><path d="M10 11v5.5M14 11v5.5"/>'),
  up: P('<path d="M12 19V5M6 11l6-6 6 6"/>'),
  check: P('<path d="M4.5 12.5l5 5L19.5 6.5"/>'),
  lock: P('<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V7.5a4 4 0 018 0v3"/>'),
  clock: P('<circle cx="12" cy="12" r="9"/><path d="M12 7v5.5l3.5 2"/>'),
  info: P('<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.6v.3"/>'),
  target: P('<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2.2"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>'),
  expand: P('<path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5"/>'),
  leaf: P('<path d="M20 4C10 4 4 9 4 16c0 2 1 4 1 4s5-1 8-4c4-4 7-8 7-12z"/><path d="M5 20c3-6 7-9 11-11"/>'),
  settings: P('<circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M18.5 5.5l-1.7 1.7M7.2 16.8l-1.7 1.7"/>'),
};

export function icon(name, cls = '') {
  const svg = ICONS[name] || ICONS.info;
  return cls ? svg.replace('class="ic"', `class="ic ${cls}"`) : svg;
}
