import { ACTIVITIES } from '../types'
import type { StoredRun } from '../types'
import { BADGE_LABELS } from '../lib/badges'
import { RunMap } from './RunMap'

type Props = { runs: StoredRun[] }

export function RecentRuns({ runs }: Props) {
  const sorted = [...runs].sort((a, b) => new Date(b.endedAt).getTime() - new Date(a.endedAt).getTime())

  if (sorted.length === 0) {
    return (
      <section className="panel">
        <h2 className="panel-title">Recent runs</h2>
        <p className="empty-state">No runs yet. Start one from the first tab.</p>
      </section>
    )
  }

  return (
    <section className="panel">
      <h2 className="panel-title">Recent runs</h2>
      <ul className="run-list">
        {sorted.map((run) => {
          const label = ACTIVITIES.find((a) => a.id === run.activityId)?.label ?? run.activityId
          const date = new Date(run.endedAt).toLocaleString(undefined, {
            dateStyle: 'medium',
            timeStyle: 'short',
          })
          const mins = Math.floor(run.durationSeconds / 60)
          const sec = run.durationSeconds % 60
          return (
            <li key={run.id} className="run-card">
              <header className="run-card-head">
                <div>
                  <strong>{label}</strong>
                  <div className="run-sub">{date}</div>
                </div>
                <div className="run-stats-line">
                  {run.miles.toFixed(2)} mi · {mins}m {sec}s · {run.calories} kcal
                </div>
              </header>
              <RunMap points={run.routePoints} miles={run.miles} />
              {run.badges.length > 0 && (
                <ul className="badge-row" aria-label="Badges earned">
                  {run.badges.map((b) => (
                    <li key={b} className="badge-pill">
                      {BADGE_LABELS[b]}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          )
        })}
      </ul>
    </section>
  )
}
