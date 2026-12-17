import React from 'react';

const iconMap = {
  html5: (
    <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
      <path d="M4 3l1.5 16.5L12 21.5l6.5-2L20 3H4z" stroke="#E34F26" strokeWidth="1.75" strokeLinejoin="round" />
      <path d="M16 7.5H8.5l.4 4h6.7l-.5 4.8L12 17.3l-3.1-1-.2-2" stroke="#E34F26" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  css3: (
    <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
      <path d="M4 3l1.5 16.5L12 21.5l6.5-2L20 3H4z" stroke="#38BDF8" strokeWidth="1.75" strokeLinejoin="round" />
      <path d="M8 7.5h8l-.5 4H9m6.5 0l-.5 4.8-3 1-3-1-.2-2" stroke="#38BDF8" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  javascript: (
    <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="3" stroke="#FACC15" strokeWidth="1.75" />
      <path d="M10 10v5.5a1.5 1.5 0 0 1-3 0" stroke="#FACC15" strokeWidth="1.75" strokeLinecap="round" />
      <path d="M16.5 10.5c-.5-.6-2.5-.7-2.5.8 0 1.6 3 1.2 3 3.2 0 1.4-2.2 1.6-3.2.7" stroke="#FACC15" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  ),
  react: (
    <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="2" fill="#22D3EE" />
      <ellipse cx="12" cy="12" rx="9" ry="3.8" stroke="#22D3EE" strokeWidth="1.5" />
      <ellipse cx="12" cy="12" rx="9" ry="3.8" stroke="#22D3EE" strokeWidth="1.5" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="9" ry="3.8" stroke="#22D3EE" strokeWidth="1.5" transform="rotate(120 12 12)" />
    </svg>
  ),
  angular: (
    <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
      <path d="M12 2.5L3.5 5.5l1.3 11L12 21.5l7.2-5 1.3-11L12 2.5z" stroke="#F43F5E" strokeWidth="1.75" strokeLinejoin="round" />
      <path d="M12 6.5L8 16h1.8l.9-2.2h2.6l.9 2.2H16L12 6.5z" stroke="#F43F5E" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  ),
  bootstrap: (
    <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
      <rect x="4" y="4" width="16" height="16" rx="4" stroke="#A78BFA" strokeWidth="1.75" />
      <path d="M9.5 8h3.3a2 2 0 0 1 0 4H9.5V8zm0 4h3.7a2.2 2.2 0 0 1 0 4.4H9.5V12z" stroke="#A78BFA" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  ),
  tailwind: (
    <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
      <path d="M7 10c1-3 3.2-4 5.5-3.2 1.6.6 2.1 2.2 3.5 2.7 1.2.4 2.3 0 3.2-1.2-1 3-3.2 4-5.5 3.2-1.6-.6-2.1-2.2-3.5-2.7-1.2-.4-2.3 0-3.2 1.2z" stroke="#38BDF8" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M4.8 15.5c1-3 3.2-4 5.5-3.2 1.6.6 2.1 2.2 3.5 2.7 1.2.4 2.3 0 3.2-1.2-1 3-3.2 4-5.5 3.2-1.6-.6-2.1-2.2-3.5-2.7-1.2-.4-2.3 0-3.2 1.2z" stroke="#38BDF8" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  ),
  nodejs: (
    <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
      <path d="M12 2.5l8 4.6v9.8l-8 4.6-8-4.6V7.1l8-4.6z" stroke="#4ADE80" strokeWidth="1.75" strokeLinejoin="round" />
      <path d="M9.5 14.5v-5l5 5v-5" stroke="#4ADE80" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  express: (
    <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="3" stroke="#CBD5E1" strokeWidth="1.6" />
      <path d="M6.5 14.5L9.5 9.5l3 5M14.5 9.5l3 5m0-5l-3 5" stroke="#CBD5E1" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  dotnet: (
    <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="#8B5CF6" strokeWidth="1.75" />
      <path d="M7.5 14.5v-5l3.5 5v-5M14 14.5h2.5m-2.5-2.5h2m-2-2.5h2.5" stroke="#A78BFA" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  csharp: (
    <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
      <path d="M12 2.5l8 4.6v9.8l-8 4.6-8-4.6V7.1l8-4.6z" stroke="#A855F7" strokeWidth="1.75" strokeLinejoin="round" />
      <path d="M12.2 9.5a3 3 0 1 0 0 5M15.2 10.5v3m1.6-3v3m-2.4-2h3.2m-3.2 1.2h3.2" stroke="#C084FC" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  php: (
    <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
      <ellipse cx="12" cy="12" rx="9.5" ry="6" stroke="#818CF8" strokeWidth="1.75" />
      <path d="M7 14v-4h1.8a1.2 1.2 0 0 1 0 2.4H7m4.5-2.4v4m0-2h2v2m2.5 0v-4h1.8a1.2 1.2 0 0 1 0 2.4H16" stroke="#A5B4FC" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  sqlserver: (
    <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
      <ellipse cx="12" cy="6" rx="7.5" ry="2.8" stroke="#F87171" strokeWidth="1.7" />
      <path d="M4.5 6v12c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8V6" stroke="#F87171" strokeWidth="1.7" />
      <path d="M4.5 12c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8" stroke="#F87171" strokeWidth="1.7" />
    </svg>
  ),
  mysql: (
    <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
      <ellipse cx="12" cy="6.5" rx="7" ry="2.6" stroke="#38BDF8" strokeWidth="1.7" />
      <path d="M5 6.5v11c0 1.44 3.13 2.6 7 2.6s7-1.16 7-2.6v-11" stroke="#38BDF8" strokeWidth="1.7" />
      <path d="M9 14c1.2-1.8 4.8-1.8 6 0" stroke="#F59E0B" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  ),
  mongodb: (
    <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
      <path d="M12 3s5.5 4.2 5.5 10.2c0 3.7-2.4 6.2-5.5 7.8-3.1-1.6-5.5-4.1-5.5-7.8C6.5 7.2 12 3 12 3z" stroke="#22C55E" strokeWidth="1.75" strokeLinejoin="round" />
      <path d="M12 7.5v13.5" stroke="#4ADE80" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  cpp: (
    <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
      <path d="M12 2.5l8 4.6v9.8l-8 4.6-8-4.6V7.1l8-4.6z" stroke="#60A5FA" strokeWidth="1.75" strokeLinejoin="round" />
      <path d="M11 9.5a3 3 0 1 0 0 5M14.5 10.8v2.4m-1.2-1.2h2.4M18 10.8v2.4m-1.2-1.2h2.4" stroke="#93C5FD" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  java: (
    <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
      <path d="M6 12.5h10v3a4 4 0 0 1-4 4h-2a4 4 0 0 1-4-4v-3z" stroke="#FB923C" strokeWidth="1.7" />
      <path d="M16 13.5h1.8a1.7 1.7 0 0 1 0 3.4H16" stroke="#FB923C" strokeWidth="1.7" />
      <path d="M9.5 8.5c0-1.5 1.5-2 1.5-3.5M13 8.5c0-1.5 1.5-2 1.5-3.5" stroke="#60A5FA" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  ),
  python: (
    <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
      <path d="M12 3.5c-3 0-3.5 1.5-3.5 3.5v2h5.5v1H7.5C5.5 10 4 11.4 4 13.5S5.5 17 7.5 17H9v-2c0-1.5 1.2-2.5 3-2.5h4.5c1.5 0 2.5-1 2.5-2.5V7c0-2-1.5-3.5-4-3.5h-3z" stroke="#60A5FA" strokeWidth="1.6" />
      <path d="M15 20.5c3 0 3.5-1.5 3.5-3.5v-2H13v-1h6.5c2 0 3.5-1.4 3.5-3.5" stroke="#FACC15" strokeWidth="1.6" strokeLinecap="round" opacity="0.9" />
      <circle cx="10.2" cy="6.2" r="0.8" fill="#60A5FA" />
      <circle cx="13.8" cy="17.8" r="0.8" fill="#FACC15" />
    </svg>
  ),
  git: (
    <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
      <path d="M12 3l9 9-9 9-9-9 9-9z" stroke="#F97316" strokeWidth="1.7" strokeLinejoin="round" />
      <circle cx="10" cy="10" r="1.5" fill="#F97316" />
      <circle cx="10" cy="15" r="1.5" fill="#F97316" />
      <circle cx="15" cy="12" r="1.5" fill="#F97316" />
      <path d="M10 11.5v2m1.2-2.8L14 11.5" stroke="#F97316" strokeWidth="1.5" />
    </svg>
  ),
  github: (
    <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
      <path
        d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"
        stroke="#E2E8F0"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  vscode: (
    <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
      <path d="M16.5 3.5L20 5.2v13.6l-3.5 1.7-9.8-8.9L4 13.7l-1.5-1 1.5-2.7L2.5 7.3l1.5-1 2.7 2.1 9.8-4.9z" stroke="#3B82F6" strokeWidth="1.65" strokeLinejoin="round" />
      <path d="M16.5 7.2v9.6" stroke="#60A5FA" strokeWidth="1.65" strokeLinecap="round" />
    </svg>
  ),
  visualstudio: (
    <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
      <path d="M16.8 3L21 5v14l-4.2 2L7.5 12l-3 2.5L3 13.3V10.7l1.5-1.2 3 2.5L16.8 3z" stroke="#A78BFA" strokeWidth="1.65" strokeLinejoin="round" />
    </svg>
  ),
  postman: (
    <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="8.5" stroke="#FB923C" strokeWidth="1.7" />
      <path d="M10.5 13.5l5-5m0 0h-3.5m3.5 0v3.5" stroke="#FB923C" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="9.2" cy="14.8" r="1.4" fill="#FB923C" />
    </svg>
  ),
  docker: (
    <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
      <path d="M4 13h14c.8 0 1.8-.6 2.3-1.4-.7-.5-1.8-.6-2.5-.3.1-.8-.3-1.6-1-2.1-.6.6-.9 1.5-.8 2.3H4v1.5z" stroke="#38BDF8" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M4.5 13c.2 3.6 2.8 6 7 6 4.5 0 7.4-2.5 8-6" stroke="#38BDF8" strokeWidth="1.65" strokeLinecap="round" />
      <rect x="6.5" y="9.5" width="2.5" height="2" stroke="#38BDF8" strokeWidth="1.3" />
      <rect x="9.5" y="9.5" width="2.5" height="2" stroke="#38BDF8" strokeWidth="1.3" />
      <rect x="12.5" y="9.5" width="2.5" height="2" stroke="#38BDF8" strokeWidth="1.3" />
      <rect x="9.5" y="7" width="2.5" height="2" stroke="#38BDF8" strokeWidth="1.3" />
    </svg>
  ),
};

export function TechIcon({ iconKey, className = '' }) {
  const icon = iconMap[iconKey];
  if (!icon) {
    return (
      <span className={`inline-flex items-center justify-center w-6 h-6 rounded bg-electric-500/20 text-electric-400 text-xs font-mono ${className}`}>
        {'</>'}
      </span>
    );
  }
  return <span className={`inline-flex items-center justify-center ${className}`}>{icon}</span>;
}
