export function CircuitBackdrop() {
  return (
    <div className="backdrop" aria-hidden="true">
      <svg className="backdrop-traces" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
        <g fill="none" stroke="currentColor" strokeWidth="1.25">
          <path d="M40 120 H280 V260 H460" />
          <path d="M460 260 H620 V140 H860" />
          <path d="M980 80 H1180 V220 H1380" />
          <path d="M80 640 H240 V480 H420 V720 H700" />
          <path d="M860 560 H1040 V760 H1280 V640" />
          <path d="M180 400 H340 V520" />
          <path d="M1100 400 H1260 V320 H1400" />
        </g>
        <g fill="currentColor">
          <circle cx="40" cy="120" r="3.5" />
          <circle cx="280" cy="260" r="3.5" />
          <circle cx="460" cy="260" r="4.5" />
          <circle cx="620" cy="140" r="3.5" />
          <circle cx="860" cy="140" r="4.5" />
          <circle cx="980" cy="80" r="3.5" />
          <circle cx="1180" cy="220" r="4.5" />
          <circle cx="240" cy="480" r="3.5" />
          <circle cx="420" cy="720" r="4.5" />
          <circle cx="700" cy="720" r="3.5" />
          <circle cx="1040" cy="760" r="4.5" />
          <circle cx="1280" cy="640" r="3.5" />
          <circle cx="340" cy="520" r="3.5" />
          <circle cx="1260" cy="320" r="3.5" />
        </g>
      </svg>
    </div>
  )
}
