interface RunMapProps {
  points: [number, number][]
  miles: number
}

export function RunMap({ points, miles }: RunMapProps) {
  const w = 320
  const h = 180
  if (points.length < 2) {
    return (
      <div className="run-map-empty" role="img" aria-label="No route captured">
        <span>No route</span>
      </div>
    )
  }
  const d = points
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p[0] * w} ${p[1] * h}`)
    .join(' ')
  return (
    <figure className="run-map">
      <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        <rect width={w} height={h} fill="#0f172a" rx="8" />
        <rect x="12" y="12" width={w - 24} height={h - 24} fill="#1e293b" rx="6" opacity="0.9" />
        <path d={d} fill="none" stroke="#22c55e" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx={points[points.length - 1][0] * w} cy={points[points.length - 1][1] * h} r="6" fill="#4ade80" />
      </svg>
      <figcaption className="run-map-caption">{miles.toFixed(2)} mi</figcaption>
    </figure>
  )
}
