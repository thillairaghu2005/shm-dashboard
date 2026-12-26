/**
 * Technical cross-section schematic depicting direct vs. diffracted ultrasonic P-wave paths
 * through a reinforced concrete element. Monochrome slate-navy styling matching the design system.
 */
export function HeroDiagram() {
  return (
    <figure className="shm-panel p-5 sm:p-6 flex flex-col gap-3">
      <svg
        viewBox="0 0 420 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Schematic of ultrasonic transmitter and receiver measuring P-wave paths across a concrete cross-section"
        className="w-full h-auto"
      >
        {/* Subtle technical grid */}
        <path
          d="M60 20V190M120 20V190M180 20V190M240 20V190M300 20V190M360 20V190M40 50H380M40 90H380M40 130H380M40 170H380"
          stroke="#EDF1F5"
          strokeWidth="1"
        />

        {/* Concrete block top face */}
        <path d="M68 58L90 40H352L330 58H68Z" fill="#EDF1F5" stroke="#94A3B8" strokeWidth="1.25" />
        {/* Concrete block side face */}
        <path d="M330 58L352 40V146L330 164V58Z" fill="#DCE3EB" stroke="#94A3B8" strokeWidth="1.25" />
        {/* Concrete block front face */}
        <rect x="68" y="58" width="262" height="106" fill="#E8EDF3" stroke="#94A3B8" strokeWidth="1.25" />

        {/* Reinforcing steel bars */}
        <line x1="80" y1="74" x2="318" y2="74" stroke="#94A3B8" strokeWidth="1.5" />
        <line x1="80" y1="148" x2="318" y2="148" stroke="#94A3B8" strokeWidth="1.5" />
        <line x1="128" y1="74" x2="128" y2="148" stroke="#CBD5E1" strokeWidth="1" />
        <line x1="199" y1="74" x2="199" y2="148" stroke="#CBD5E1" strokeWidth="1" />
        <line x1="270" y1="74" x2="270" y2="148" stroke="#CBD5E1" strokeWidth="1" />

        {/* Direct path */}
        <line x1="68" y1="111" x2="330" y2="111" stroke="#1E3A5F" strokeWidth="1.75" strokeDasharray="4 4" />

        {/* Diffracted path around flaw */}
        <path
          d="M68 111 Q199 70 330 111"
          stroke="#1E3A5F"
          strokeWidth="2"
          fill="none"
        />

        {/* Flaw line */}
        <path d="M199 95L196 108L202 117L198 128" stroke="#111827" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

        {/* Transmitter transducer */}
        <rect x="52" y="97" width="16" height="28" rx="2" fill="#1E3A5F" />
        <line x1="36" y1="111" x2="52" y2="111" stroke="#1E3A5F" strokeWidth="1.75" />

        {/* Receiver transducer */}
        <rect x="330" y="97" width="16" height="28" rx="2" fill="#334155" />
        <line x1="346" y1="111" x2="362" y2="111" stroke="#334155" strokeWidth="1.75" />

        {/* Labels */}
        <text x="44" y="88" fill="#1E3A5F" fontSize="11" fontWeight="600" textAnchor="middle" fontFamily="'Inter Tight Variable', 'Inter Tight', sans-serif">
          TX
        </text>
        <text x="354" y="88" fill="#334155" fontSize="11" fontWeight="600" textAnchor="middle" fontFamily="'Inter Tight Variable', 'Inter Tight', sans-serif">
          RX
        </text>
        {/* Label chip to keep detour path clear */}
        <rect x="122" y="64" width="154" height="19" rx="4" fill="#E8EDF3" />
        <text x="199" y="77" fill="#111827" fontSize="10" fontWeight="500" textAnchor="middle" fontFamily="'Inter Tight Variable', 'Inter Tight', sans-serif">
          Detour path around internal flaw
        </text>
        <text x="199" y="136" fill="#475569" fontSize="10" textAnchor="middle" fontFamily="'Inter Tight Variable', 'Inter Tight', sans-serif">
          Direct reference path (L)
        </text>

        {/* Dimension rule */}
        <line x1="68" y1="184" x2="330" y2="184" stroke="#64748B" strokeWidth="1" />
        <line x1="68" y1="179" x2="68" y2="189" stroke="#64748B" strokeWidth="1" />
        <line x1="330" y1="179" x2="330" y2="189" stroke="#64748B" strokeWidth="1" />
        <text x="199" y="201" fill="#475569" fontSize="10.5" textAnchor="middle" fontFamily="'Inter Tight Variable', 'Inter Tight', sans-serif">
          Direct transmission span (Time of Flight increases around voids)
        </text>
      </svg>

      <figcaption className="font-secondary text-xs text-fg-muted">
        Direct vs. diffracted P-wave propagation across a reinforced concrete section.
      </figcaption>
    </figure>
  )
}
