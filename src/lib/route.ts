/** Deterministic fake GPS path for map preview (lng, lat-ish normalized 0–1). */
export function generateRoutePoints(seed: string, pointCount = 24): [number, number][] {
  let h = 0
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0
  const rand = () => {
    h = (h * 1664525 + 1013904223) >>> 0
    return (h & 0xffff) / 0xffff
  }
  const pts: [number, number][] = []
  let x = 0.12 + rand() * 0.1
  let y = 0.35 + rand() * 0.15
  const step = 0.04
  for (let i = 0; i < pointCount; i++) {
    x += (rand() - 0.45) * step * 2.2
    y += (rand() - 0.48) * step * 2.2
    x = Math.min(0.92, Math.max(0.08, x))
    y = Math.min(0.88, Math.max(0.12, y))
    pts.push([x, y])
  }
  return pts
}
