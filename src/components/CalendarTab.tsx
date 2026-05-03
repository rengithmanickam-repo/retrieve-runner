import { useMemo } from 'react'
import type { StoredRun } from '../types'
import type { BadgeId } from '../types'
import { BADGE_LABELS } from '../lib/badges'

type Props = { runs: StoredRun[] }

export function CalendarTab({ runs }: Props) {
  const stats = useMemo(() => {
    const byYear: Record<number, number> = {}
    const badgeTotals: Partial<Record<BadgeId, number>> = {}
    let totalCal = 0
    let totalMuscles = 0

    for (const r of runs) {
      const y = new Date(r.endedAt).getFullYear()
      byYear[y] = (byYear[y] ?? 0) + r.calories
      totalCal += r.calories
      totalMuscles += r.muscles
      for (const b of r.badges) {
        badgeTotals[b] = (badgeTotals[b] ?? 0) + 1
      }
    }

    const years = Object.keys(byYear)
      .map(Number)
      .sort((a, b) => a - b)

    const maxCal = Math.max(...Object.values(byYear), 1)

    return { byYear, years, badgeTotals, totalCal, totalMuscles, maxCal, totalRuns: runs.length }
  }, [runs])

  const badgesUnlockedKinds = (
    ['begginer', 'ultimate', 'fourk', 'k100000'] as BadgeId[]
  ).filter((b) => (stats.badgeTotals[b] ?? 0) > 0)

  return (
    <section className="panel score-panel">
      <h2 className="panel-title">Calendar &amp; scorecard</h2>
      <p className="panel-intro">Lifetime stats saved on this device.</p>

      <div className="score-grid">
        <article className="score-card hero-stat">
          <span className="score-label">Total runs</span>
          <span className="score-value">{stats.totalRuns}</span>
        </article>
        <article className="score-card hero-stat">
          <span className="score-label">Calories (all years)</span>
          <span className="score-value">{stats.totalCal.toLocaleString()}</span>
        </article>
        <article className="score-card hero-stat">
          <span className="score-label">Muscles (total)</span>
          <span className="score-value">{stats.totalMuscles.toLocaleString()}</span>
        </article>
        <article className="score-card hero-stat">
          <span className="score-label">Badge kinds earned</span>
          <span className="score-value">{badgesUnlockedKinds.length}</span>
        </article>
      </div>

      <h3 className="subsection-title">Calories through the years</h3>
      {stats.years.length === 0 ? (
        <p className="empty-state">Log runs to populate your yearly chart.</p>
      ) : (
        <ul className="year-bars">
          {stats.years.map((y) => {
            const c = stats.byYear[y] ?? 0
            const pct = Math.round((c / stats.maxCal) * 100)
            return (
              <li key={y} className="year-row">
                <span className="year-label">{y}</span>
                <div className="bar-track">
                  <div className="bar-fill" style={{ width: `${pct}%` }} />
                </div>
                <span className="year-cal">{c.toLocaleString()} kcal</span>
              </li>
            )
          })}
        </ul>
      )}

      <h3 className="subsection-title">Badge scorecard</h3>
      <p className="muted-small">Counts how many runs qualified for each badge.</p>
      <ul className="badge-score">
        {(['begginer', 'ultimate', 'fourk', 'k100000'] as BadgeId[]).map((b) => (
          <li key={b} className="badge-score-row">
            <span>{BADGE_LABELS[b]}</span>
            <span className="badge-count">{stats.badgeTotals[b] ?? 0}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
