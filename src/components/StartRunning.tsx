import { useEffect, useRef, useState } from 'react'
import type { ActivityDef } from '../types'

type Props = {
  activities: ActivityDef[]
  onSave: (payload: {
    activityId: ActivityDef['id']
    durationSeconds: number
    miles: number
    startedAt: Date
    endedAt: Date
  }) => void
}

function formatElapsed(totalSec: number) {
  const h = Math.floor(totalSec / 3600)
  const m = Math.floor((totalSec % 3600) / 60)
  const s = totalSec % 60
  const ss = String(s).padStart(2, '0')
  if (h > 0) return `${h}:${String(m).padStart(2, '0')}:${ss}`
  return `${m}:${ss}`
}

export function StartRunning({ activities, onSave }: Props) {
  const [activeId, setActiveId] = useState<ActivityDef['id'] | null>(null)
  const [elapsed, setElapsed] = useState(0)
  const startRef = useRef<number | null>(null)
  const tickRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [draftMiles, setDraftMiles] = useState('3')
  const [pending, setPending] = useState<{
    activityId: ActivityDef['id']
    durationSeconds: number
    startedAt: Date
    endedAt: Date
  } | null>(null)

  useEffect(() => {
    return () => {
      if (tickRef.current) clearInterval(tickRef.current)
    }
  }, [])

  const stopInterval = () => {
    if (tickRef.current) {
      clearInterval(tickRef.current)
      tickRef.current = null
    }
  }

  const handlePlay = (id: ActivityDef['id']) => {
    if (activeId === id) return
    if (activeId) {
      stopInterval()
    }
    setActiveId(id)
    setElapsed(0)
    const started = Date.now()
    startRef.current = started
    tickRef.current = setInterval(() => {
      if (startRef.current) setElapsed(Math.floor((Date.now() - startRef.current) / 1000))
    }, 500)
  }

  const openFinalize = () => {
    stopInterval()
    if (!activeId || startRef.current == null) return
    const endedAt = new Date()
    const durationSeconds = Math.max(1, Math.floor((endedAt.getTime() - startRef.current) / 1000))
    setPending({
      activityId: activeId,
      durationSeconds,
      startedAt: new Date(startRef.current),
      endedAt,
    })
    startRef.current = null
    setActiveId(null)
    setElapsed(0)
    setDraftMiles('3')
    setModalOpen(true)
  }

  const confirmSave = () => {
    const m = Number.parseFloat(draftMiles)
    if (!pending || Number.isNaN(m) || m <= 0) return
    onSave({
      ...pending,
      miles: m,
    })
    setModalOpen(false)
    setPending(null)
  }

  return (
    <section className="panel start-panel">
      <h2 className="panel-title">Start running</h2>
      <p className="panel-intro">Tap play to start a timer. Tap again to finish and enter your miles.</p>
      <ul className="activity-grid">
        {activities.map((a) => {
          const playing = activeId === a.id
          return (
            <li key={a.id} className="activity-card">
              <div className="activity-label">{a.label}</div>
              <button
                type="button"
                className={`play-btn ${playing ? 'playing' : ''}`}
                onClick={() => (playing ? openFinalize() : handlePlay(a.id))}
                aria-pressed={playing}
                aria-label={playing ? `Finish ${a.label}` : `Start ${a.label}`}
              >
                {playing ? (
                  <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
                    <rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
                    <polygon points="8,6 20,12 8,18" fill="currentColor" />
                  </svg>
                )}
              </button>
              {playing && <span className="elapsed">{formatElapsed(elapsed)}</span>}
            </li>
          )
        })}
      </ul>

      {modalOpen && pending && (
        <div
          className="modal-backdrop"
          role="presentation"
          onClick={(e) => e.target === e.currentTarget && setModalOpen(false)}
        >
          <div className="modal" role="dialog" aria-labelledby="save-run-title">
            <h3 id="save-run-title">Log this run</h3>
            <p className="modal-meta">
              {activities.find((x) => x.id === pending.activityId)?.label} ·{' '}
              {formatElapsed(pending.durationSeconds)}
            </p>
            <label className="field">
              <span>Miles</span>
              <input
                type="number"
                min={0.1}
                step={0.1}
                value={draftMiles}
                onChange={(e) => setDraftMiles(e.target.value)}
                autoFocus
              />
            </label>
            <div className="modal-actions">
              <button type="button" className="btn-secondary" onClick={() => setModalOpen(false)}>
                Cancel
              </button>
              <button type="button" className="btn-primary" onClick={confirmSave}>
                Save run
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
