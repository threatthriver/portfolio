import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface FormulaProps {
  className: string;
  label: string;
  children: ReactNode;
}

function Formula({ className, label, children }: FormulaProps) {
  return (
    <div className={cn("absolute items-start gap-3 font-mono-tag", className)}>
      <span className="mt-0.5 text-[7px] font-semibold uppercase tracking-[0.2em] text-accent/35">
        {label}
      </span>
      <span className="whitespace-nowrap text-[10px] tracking-[-0.02em] text-foreground/[0.11]">
        {children}
      </span>
    </div>
  );
}

export function TechnicalBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 select-none overflow-hidden"
    >
      <div className="absolute -left-40 top-[8%] h-80 w-80 rounded-full bg-accent/[0.055] blur-3xl" />
      <div className="absolute -right-32 bottom-[4%] h-72 w-72 rounded-full bg-signal/[0.075] blur-3xl" />

      <svg
        viewBox="0 0 1440 1000"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        role="presentation"
        focusable="false"
      >
        <defs>
          <linearGradient id="technical-line" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="hsl(var(--accent))" stopOpacity="0.04" />
            <stop offset="0.5" stopColor="hsl(var(--accent))" stopOpacity="0.28" />
            <stop offset="1" stopColor="hsl(var(--signal))" stopOpacity="0.08" />
          </linearGradient>
          <radialGradient id="technical-orbit" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="hsl(var(--accent))" stopOpacity="0.05" />
            <stop offset="1" stopColor="hsl(var(--accent))" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="720" cy="500" r="430" fill="url(#technical-orbit)" />
        <circle
          cx="720"
          cy="500"
          r="405"
          fill="none"
          stroke="hsl(var(--foreground))"
          strokeOpacity="0.035"
          strokeWidth="1"
          strokeDasharray="3 15"
        />

        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <g opacity="0.72">
            <path
              d="M22 292H430M74 92V344"
              stroke="hsl(var(--foreground))"
              strokeOpacity="0.075"
            />
            <path
              d="M74 286C116 281 139 307 174 267C218 216 245 238 280 191C312 148 352 154 425 112"
              stroke="url(#technical-line)"
              strokeWidth="2.2"
            />
            <path
              d="M74 236H425M174 92V292M280 92V292M384 92V292"
              stroke="hsl(var(--foreground))"
              strokeOpacity="0.035"
              strokeDasharray="4 9"
            />
            <circle cx="174" cy="267" r="4" fill="hsl(var(--signal))" fillOpacity="0.26" />
            <circle cx="280" cy="191" r="4" fill="hsl(var(--accent))" fillOpacity="0.3" />
            <circle cx="425" cy="112" r="4" fill="hsl(var(--accent))" fillOpacity="0.3" />
          </g>

          <g transform="translate(1070 92)" opacity="0.58">
            <path
              d="M42 58L142 22L224 82L168 172L72 184L18 116L42 58ZM42 58L168 172M142 22L72 184M224 82L18 116M42 58L224 82M18 116L168 172"
              stroke="hsl(var(--foreground))"
              strokeOpacity="0.095"
            />
            <circle cx="42" cy="58" r="13" fill="hsl(var(--surface))" fillOpacity="0.7" stroke="hsl(var(--accent))" strokeOpacity="0.22" />
            <circle cx="142" cy="22" r="8" fill="hsl(var(--signal))" fillOpacity="0.2" stroke="hsl(var(--foreground))" strokeOpacity="0.12" />
            <circle cx="224" cy="82" r="11" fill="hsl(var(--surface))" fillOpacity="0.7" stroke="hsl(var(--accent))" strokeOpacity="0.22" />
            <circle cx="168" cy="172" r="14" fill="hsl(var(--accent))" fillOpacity="0.11" stroke="hsl(var(--accent))" strokeOpacity="0.24" />
            <circle cx="72" cy="184" r="8" fill="hsl(var(--signal))" fillOpacity="0.2" stroke="hsl(var(--foreground))" strokeOpacity="0.12" />
            <circle cx="18" cy="116" r="10" fill="hsl(var(--surface))" fillOpacity="0.7" stroke="hsl(var(--foreground))" strokeOpacity="0.14" />
          </g>

          <g transform="translate(58 734)" opacity="0.52">
            <rect width="228" height="154" rx="18" stroke="hsl(var(--foreground))" strokeOpacity="0.085" />
            <path
              d="M24 32H204M24 67H204M24 102H204M67 20V134M114 20V134M161 20V134"
              stroke="hsl(var(--foreground))"
              strokeOpacity="0.055"
            />
            <rect x="71" y="71" width="39" height="27" rx="5" fill="hsl(var(--accent))" fillOpacity="0.1" stroke="hsl(var(--accent))" strokeOpacity="0.18" />
            <rect x="165" y="36" width="35" height="27" rx="5" fill="hsl(var(--signal))" fillOpacity="0.16" stroke="hsl(var(--foreground))" strokeOpacity="0.08" />
            <path d="M8 16H-8V32M220 138H236V122" stroke="hsl(var(--accent))" strokeOpacity="0.22" strokeWidth="1.5" />
          </g>

          <g transform="translate(1110 690)" opacity="0.64">
            <circle cx="120" cy="120" r="104" stroke="hsl(var(--foreground))" strokeOpacity="0.055" />
            <circle cx="120" cy="120" r="72" stroke="hsl(var(--foreground))" strokeOpacity="0.06" strokeDasharray="2 10" />
            <path
              d="M24 142C58 66 103 193 138 100C163 35 194 80 228 41"
              stroke="url(#technical-line)"
              strokeWidth="2"
            />
            <path d="M120 2V238M2 120H238" stroke="hsl(var(--foreground))" strokeOpacity="0.045" />
            <circle cx="138" cy="100" r="4" fill="hsl(var(--signal))" fillOpacity="0.3" />
          </g>

          <path d="M8 72H54M31 49V95M1386 72H1432M1409 49V95" stroke="hsl(var(--foreground))" strokeOpacity="0.12" />
          <path d="M8 928H54M31 905V951M1386 928H1432M1409 905V951" stroke="hsl(var(--foreground))" strokeOpacity="0.12" />
          <path d="M0 500H24M1416 500H1440" stroke="hsl(var(--accent))" strokeOpacity="0.18" strokeWidth="2" />
        </g>

        <g fill="hsl(var(--foreground))" fillOpacity="0.12" fontFamily="IBM Plex Mono, monospace" fontSize="9" letterSpacing="1.5">
          <text x="88" y="112">LOSS TRAJECTORY / Δ</text>
          <text x="1090" y="302">ATTENTION GRAPH / N=6</text>
          <text x="72" y="914">WEIGHT MATRIX / 04</text>
          <text x="1170" y="948">SIGNAL CURVE / 05</text>
        </g>
      </svg>

      <Formula className="left-[2.5vw] top-[15%] hidden xl:flex" label="Loss / 01">
        ℒ(θ) = −Σₜ log p<sub>θ</sub>(xₜ | x&lt;ₜ)
      </Formula>
      <Formula className="right-[2.5vw] top-[34%] hidden lg:flex" label="Attention / 02">
        A(Q,K,V) = softmax(QKᵀ / √d<sub>k</sub>)V
      </Formula>
      <Formula className="bottom-[18%] left-[2.5vw] hidden xl:flex" label="Update / 03">
        θₜ₊₁ = θₜ − η · ∇ℒ(θₜ)
      </Formula>
      <Formula className="bottom-[10%] right-[2.5vw] hidden md:flex" label="Scaling / 04">
        FLOPs ≈ 6ND = 2.29 × 10¹⁹
      </Formula>

      <div className="absolute right-3 top-[18%] hidden flex-col items-end gap-1 font-mono-tag text-[7px] uppercase tracking-[0.18em] text-foreground/[0.085] sm:flex lg:hidden">
        <span>P = 1.123 × 10⁹</span>
        <span>T = 6.098 × 10⁹</span>
        <span className="text-accent/25">MFU = 31.7%</span>
      </div>

      <div className="absolute -bottom-8 -right-4 font-serif-accent text-[10rem] leading-none text-foreground/[0.025] sm:hidden">
        ∑
      </div>
    </div>
  );
}
