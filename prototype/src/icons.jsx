// Minimal inline SVG icon set (stroke-based, currentColor)
const S = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' }

export const Play = (p) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M8 5v14l11-7L8 5Z" /></svg>
export const YtGlyph = (p) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M10 15V9l5 3-5 3Z" /></svg>
export const Check = (p) => <svg viewBox="0 0 24 24" {...S} {...p}><path d="M20 6 9 17l-5-5" /></svg>
export const Shield = (p) => <svg viewBox="0 0 24 24" {...S} {...p}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" /></svg>
export const ShieldCheck = (p) => <svg viewBox="0 0 24 24" {...S} {...p}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" /><path d="m9 12 2 2 4-4" /></svg>
export const Lock = (p) => <svg viewBox="0 0 24 24" {...S} {...p}><rect x="4.5" y="11" width="15" height="10" rx="2.5" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>
export const User = (p) => <svg viewBox="0 0 24 24" {...S} {...p}><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></svg>
export const Users = (p) => <svg viewBox="0 0 24 24" {...S} {...p}><circle cx="9" cy="8" r="3.4" /><path d="M2.5 20a6.5 6.5 0 0 1 13 0" /><path d="M16 5.2a3.4 3.4 0 0 1 0 6.6M21.5 20a6.5 6.5 0 0 0-4-6" /></svg>
export const Phone = (p) => <svg viewBox="0 0 24 24" {...S} {...p}><rect x="6" y="2.5" width="12" height="19" rx="3" /><path d="M11 18.5h2" /></svg>
export const Tv = (p) => <svg viewBox="0 0 24 24" {...S} {...p}><rect x="2.5" y="5" width="19" height="13" rx="2.5" /><path d="M8 21h8M12 18v3" /></svg>
export const Bell = (p) => <svg viewBox="0 0 24 24" {...S} {...p}><path d="M6 9a6 6 0 0 1 12 0c0 5 2 6 2 6H4s2-1 2-6Z" /><path d="M10.5 19a1.7 1.7 0 0 0 3 0" /></svg>
export const Search = (p) => <svg viewBox="0 0 24 24" {...S} {...p}><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /></svg>
export const Home = (p) => <svg viewBox="0 0 24 24" {...S} {...p}><path d="M3 11 12 3l9 8" /><path d="M5 10v10h14V10" /></svg>
export const Compass = (p) => <svg viewBox="0 0 24 24" {...S} {...p}><circle cx="12" cy="12" r="9" /><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" /></svg>
export const PlusCircle = (p) => <svg viewBox="0 0 24 24" {...S} {...p}><circle cx="12" cy="12" r="9" /><path d="M12 8v8M8 12h8" /></svg>
export const Library = (p) => <svg viewBox="0 0 24 24" {...S} {...p}><path d="M4 6v13M8 4v15" /><rect x="12" y="5" width="8" height="14" rx="1.5" /></svg>
export const Chevron = (p) => <svg viewBox="0 0 24 24" {...S} {...p}><path d="m9 6 6 6-6 6" /></svg>
export const ArrowLeft = (p) => <svg viewBox="0 0 24 24" {...S} {...p}><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
export const Eye = (p) => <svg viewBox="0 0 24 24" {...S} {...p}><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" /><circle cx="12" cy="12" r="3" /></svg>
export const EyeOff = (p) => <svg viewBox="0 0 24 24" {...S} {...p}><path d="M9.9 5.1A9 9 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3 3.6M6.2 6.2A17 17 0 0 0 2 12s3.5 7 10 7a9 9 0 0 0 3.8-.8" /><path d="m3 3 18 18" /></svg>
export const Sparkle = (p) => <svg viewBox="0 0 24 24" {...S} {...p}><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18" /></svg>
export const Trash = (p) => <svg viewBox="0 0 24 24" {...S} {...p}><path d="M4 7h16M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M6 7l1 13a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-13" /></svg>
export const Download = (p) => <svg viewBox="0 0 24 24" {...S} {...p}><path d="M12 3v12M7 11l5 5 5-5M4 21h16" /></svg>
export const Globe = (p) => <svg viewBox="0 0 24 24" {...S} {...p}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.7 2.5 15.3 0 18M12 3c-2.5 2.7-2.5 15.3 0 18" /></svg>
export const FileText = (p) => <svg viewBox="0 0 24 24" {...S} {...p}><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z" /><path d="M14 3v5h5M9 13h6M9 17h4" /></svg>
export const Sliders = (p) => <svg viewBox="0 0 24 24" {...S} {...p}><path d="M4 6h16M4 12h16M4 18h16" /><circle cx="9" cy="6" r="2.2" fill="currentColor" stroke="none" /><circle cx="15" cy="12" r="2.2" fill="currentColor" stroke="none" /><circle cx="8" cy="18" r="2.2" fill="currentColor" stroke="none" /></svg>
export const Ban = (p) => <svg viewBox="0 0 24 24" {...S} {...p}><circle cx="12" cy="12" r="9" /><path d="m5.6 5.6 12.8 12.8" /></svg>
export const Info = (p) => <svg viewBox="0 0 24 24" {...S} {...p}><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8h.01" /></svg>
export const Clock = (p) => <svg viewBox="0 0 24 24" {...S} {...p}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
export const Wifi = (p) => <svg viewBox="0 0 24 24" {...S} {...p}><path d="M2 8.5a15 15 0 0 1 20 0M5 12a10 10 0 0 1 14 0M8.5 15.5a5 5 0 0 1 7 0" /><path d="M12 19h.01" /></svg>
export const Battery = (p) => <svg viewBox="0 0 24 24" {...S} {...p}><rect x="2" y="8" width="18" height="8" rx="2" /><path d="M22 11v2" /><rect x="4" y="10" width="12" height="4" rx="1" fill="currentColor" stroke="none" /></svg>
export const Heart = (p) => <svg viewBox="0 0 24 24" {...S} {...p}><path d="M12 20s-7-4.3-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.7-7 10-7 10Z" /></svg>
export const Cog = (p) => <svg viewBox="0 0 24 24" {...S} {...p}><circle cx="12" cy="12" r="3" /><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1" /></svg>
