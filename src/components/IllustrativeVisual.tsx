/** Abstract generative artwork: used where no real screenshot exists. Deliberately carries no numbers or axes. */
export function IllustrativeVisual() {
  const bars = Array.from({ length: 14 }, (_, i) => 28 + Math.abs(Math.sin(i * 1.7) * 46) + (i % 4) * 8)
  const pts = bars.map((h, i) => `${60 + i * 52},${300 - h}`)
  const last = 60 + 13 * 52
  return (
    <svg viewBox="0 0 880 440" className="h-full w-full" role="img" aria-label="Abstract illustration of bars and a rising forecast line. Not a screenshot.">
      <defs>
        <linearGradient id="il-bar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="var(--accent)" stopOpacity=".95" /><stop offset="1" stopColor="var(--accent)" stopOpacity=".12" /></linearGradient>
        <radialGradient id="il-glow" cx="70%" cy="30%" r="70%"><stop offset="0" stopColor="var(--accent)" stopOpacity=".18" /><stop offset="1" stopColor="var(--ink-2)" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width="880" height="440" fill="var(--ink-2)" />
      <rect width="880" height="440" fill="url(#il-glow)" />
      {Array.from({ length: 11 }, (_, i) => <line key={i} x1={0} x2={880} y1={40 + i * 36} y2={40 + i * 36} stroke="var(--art-grid)" />)}
      {Array.from({ length: 17 }, (_, i) => <line key={i} y1={0} y2={440} x1={i * 55} x2={i * 55} stroke="var(--art-grid)" />)}
      {bars.map((h, i) => <rect key={i} x={46 + i * 52} y={300 - h} width={28} height={h} rx={3} fill="url(#il-bar)" />)}
      <polyline points={pts.join(' ')} fill="none" stroke="var(--paper)" strokeWidth={2} strokeLinejoin="round" opacity=".85" />
      <path d={`M ${last},${300 - bars[13]} C ${last + 60},${300 - bars[13] - 30} ${last + 110},${300 - bars[13] - 60} ${last + 150},${300 - bars[13] - 110}`} fill="none" stroke="var(--accent)" strokeWidth={3} strokeDasharray="8 8" strokeLinecap="round" transform="translate(-95 0)" />
      {pts.map((p, i) => { const [x, y] = p.split(',').map(Number); return <circle key={i} cx={x} cy={y} r={3.2} fill="var(--ink)" stroke="var(--paper)" strokeWidth={1.4} /> })}
      <rect x="46" y="350" width="150" height="8" rx="4" fill="var(--paper)" opacity=".12" />
      <rect x="46" y="372" width="96" height="8" rx="4" fill="var(--paper)" opacity=".07" />
      <rect x="640" y="46" width="190" height="64" rx="10" fill="var(--paper)" opacity=".04" stroke="var(--paper)" strokeOpacity=".12" />
      <rect x="656" y="62" width="70" height="8" rx="4" fill="var(--accent)" opacity=".7" />
      <rect x="656" y="82" width="120" height="8" rx="4" fill="var(--paper)" opacity=".14" />
    </svg>
  )
}
