const base = { fill: "none", stroke: "currentColor", strokeWidth: 1.5, "aria-hidden": true } as const;

export const PanelIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" {...base}><rect x="2.5" y="3.5" width="15" height="13" rx="2.5" /><path d="M7.5 3.5v13" /></svg>
);
export const NewChatIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" {...base}><circle cx="10" cy="10" r="7.5" /><path d="M10 6.5v7M6.5 10h7" /></svg>
);
export const ProjectsIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" {...base}><path d="M3 6.5h14v9a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 3 15.5z" /><path d="M5 6.5V4.5h10v2" /></svg>
);
export const PaperIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" {...base}><path d="M5 2.5h7l3 3v12H5z" /><path d="M8 9h5M8 12h5" /></svg>
);
export const MailIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" {...base}><rect x="2.5" y="4.5" width="15" height="11" rx="2" /><path d="m3 5.5 7 5.5 7-5.5" /></svg>
);
export const SendIcon = () => (
  <svg width="18" height="18" viewBox="0 0 20 20" {...base} strokeWidth={1.6}><path d="M16 4v6.5a2 2 0 0 1-2 2H4M8 8.5l-4 4 4 4" /></svg>
);
export const ChevronIcon = () => (
  <svg width="14" height="14" viewBox="0 0 20 20" {...base} strokeWidth={2}><path d="m8 5 5 5-5 5" /></svg>
);
export const SunIcon = () => (
  <svg width="18" height="18" viewBox="0 0 20 20" {...base}><circle cx="10" cy="10" r="3.5" /><path d="M10 2v2M10 16v2M2 10h2M16 10h2M4.3 4.3l1.4 1.4M14.3 14.3l1.4 1.4M4.3 15.7l1.4-1.4M14.3 5.7l1.4-1.4" /></svg>
);
export const MoonIcon = () => (
  <svg width="18" height="18" viewBox="0 0 20 20" {...base}><path d="M16.5 12.5A7 7 0 0 1 7.5 3.5a7 7 0 1 0 9 9z" /></svg>
);
