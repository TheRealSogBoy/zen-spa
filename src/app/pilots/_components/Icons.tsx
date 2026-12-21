import React from "react";

export function ParagliderMark({ className = "w-6 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M4 13C10.5 4.5 20 2 24 2C28 2 37.5 4.5 44 13C38.5 9.8 31.5 8.5 24 8.5C16.5 8.5 9.5 9.8 4 13Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9 11L22.5 26M17 9.2L23.5 25.5M31 9.2L24.5 25.5M39 11L25.5 26"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        opacity="0.7"
      />
      <circle cx="24" cy="27.5" r="2.2" fill="currentColor" />
    </svg>
  );
}

export function TopographicBackdrop({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1200 600"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <path
        d="M-60 440C120 390 240 460 410 410C580 360 680 260 890 290C1060 315 1140 240 1260 210"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M-60 490C140 440 270 505 445 455C620 405 720 310 930 340C1090 365 1160 295 1260 265"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M-60 390C100 340 215 410 380 360C545 310 645 215 855 240C1025 260 1120 185 1260 155"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M-40 330C120 285 210 350 355 305C500 260 610 165 820 185C990 202 1100 130 1260 95"
        stroke="currentColor"
        strokeWidth="0.9"
      />
      <path
        d="M40 560C220 505 340 555 510 505C680 455 795 375 995 400C1130 418 1190 365 1260 340"
        stroke="currentColor"
        strokeWidth="0.9"
      />
    </svg>
  );
}

export function WhatsAppIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

export function CashIcon({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect x="2.5" y="6.5" width="23" height="15" rx="2.5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="14" cy="14" r="3.25" stroke="currentColor" strokeWidth="1.5" />
      <path d="M6.5 10V10.01M21.5 18V18.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M5.5 14H7.5M20.5 14H22.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function NeckShouldersIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <circle cx="12" cy="6.5" r="2.75" />
      <path d="M5 19.5C5.6 15.2 8.2 13 12 13C15.8 13 18.4 15.2 19 19.5" />
      <path d="M8.5 11.5C7 12.2 5.8 13.3 5 14.8" opacity="0.55" />
      <path d="M15.5 11.5C17 12.2 18.2 13.3 19 14.8" opacity="0.55" />
    </svg>
  );
}

export function BackRelaxIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M12 4V20" />
      <path d="M7.5 7.5C9 8.5 10.5 9 12 9C13.5 9 15 8.5 16.5 7.5" />
      <path d="M7 12C8.8 13 10.4 13.4 12 13.4C13.6 13.4 15.2 13 17 12" />
      <path d="M8.5 16.5C9.8 17.2 10.9 17.5 12 17.5C13.1 17.5 14.2 17.2 15.5 16.5" />
    </svg>
  );
}

export function TiredLegsIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M9 4L8 12.5L9.5 20" />
      <path d="M15 4L16 12.5L14.5 20" />
      <path d="M6.5 20H10.5M13.5 20H17.5" />
      <path d="M10.5 9.5H13.5" opacity="0.55" />
    </svg>
  );
}

export function FacialDropIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M12 3.5C12 3.5 6.5 10.2 6.5 14.5C6.5 17.6 9 20 12 20C15 20 17.5 17.6 17.5 14.5C17.5 10.2 12 3.5 12 3.5Z" />
      <path d="M9.8 15C9.8 16.4 10.8 17.4 12.2 17.4" opacity="0.6" />
    </svg>
  );
}
