"use client";

interface ArchitecturalFallbackProps {
  stageNumber?: string;
  label?: string;
  title?: string;
}

export default function ArchitecturalFallback({
  stageNumber = "00",
  label = "BLUEPRINT",
  title = "Architectural Elevation",
}: ArchitecturalFallbackProps) {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-[#0B0E0D] text-[#A9B2AC]">
      <svg
        viewBox="0 0 800 450"
        className="h-full w-full opacity-45"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <pattern id="arch-grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" stroke="#24322C" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="800" height="450" fill="url(#arch-grid)" />
        <rect x="140" y="95" width="520" height="260" stroke="#B86B43" strokeWidth="1.5" />
        <line x1="140" y1="225" x2="660" y2="225" stroke="#24322C" strokeWidth="1.5" />
        <line x1="400" y1="95" x2="400" y2="355" stroke="#24322C" strokeWidth="1.5" />
        <polygon points="120,95 400,35 680,95" stroke="#D88B63" strokeWidth="1.5" />
        <rect x="200" y="140" width="80" height="60" stroke="#A9B2AC" strokeWidth="1" />
        <rect x="520" y="140" width="80" height="60" stroke="#A9B2AC" strokeWidth="1" />
        <rect x="365" y="255" width="70" height="100" stroke="#B86B43" strokeWidth="1.2" />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
        <span className="font-sans text-[11px] uppercase tracking-[0.28em] text-[#D88B63]">
          Stage {stageNumber} · {label}
        </span>
        <p className="mt-2 font-serif text-2xl text-[#F3EFE8]">{title}</p>
      </div>
    </div>
  );
}
