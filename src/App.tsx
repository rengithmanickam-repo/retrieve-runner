import { useEffect, useState } from 'react'
import { Logo } from './components/Logo'
import { StartRunning } from './components/StartRunning'
import { RecentRuns } from './components/RecentRuns'
import { ShoesTab } from './components/ShoesTab'
import { CalendarTab } from './components/CalendarTab'
import { ACTIVITIES, type ActivityId, type Shoe, type StoredRun } from './types'
import { computeBadges } from './lib/badges'
import { estimateCalories, musclesFromCalories } from './lib/calories'
import { generateRoutePoints } from './lib/route'
import { loadRuns, saveRuns, loadShoes, saveShoes } from './lib/storage'
import './App.css'

type TabId = 'start' | 'recent' | 'shoes' | 'calendar'

const TAB_LABELS: { id: TabId; label: string }[] = [
  { id: 'start', label: 'Start running' },
  { id: 'recent', label: 'Recent runs' },
  { id: 'shoes', label: 'Shoes' },
  { id: 'calendar', label: 'Calendar' },
]

export default function App() {
  const [tab, setTab] = useState<TabId>('start')
  const [runs, setRuns] = useState<StoredRun[]>(() => loadRuns())
  const [shoes, setShoes] = useState<Shoe[]>(() => loadShoes())

  useEffect(() => {
    saveRuns(runs)
  }, [runs])

  useEffect(() => {
    saveShoes(shoes)
  }, [shoes])

  function handleSave(payload: {
    activityId: ActivityId
    durationSeconds: number
    miles: number
    startedAt: Date
    endedAt: Date
  }) {
    const badges = computeBadges(payload.miles, payload.durationSeconds)
    const calories = estimateCalories(payload.activityId, payload.miles)
    const muscles = musclesFromCalories(calories)
    const id =
      typeof crypto !== 'undefined' && crypto.randomUUID
        ? crypto.randomUUID()
        : `run-${Date.now()}-${Math.random().toString(36).slice(2)}`

    const stored: StoredRun = {
      id,
      activityId: payload.activityId,
      startedAt: payload.startedAt.toISOString(),
      endedAt: payload.endedAt.toISOString(),
      durationSeconds: payload.durationSeconds,
      miles: payload.miles,
      calories,
      muscles,
      badges,
      routePoints: generateRoutePoints(id + payload.endedAt.toISOString()),
    }
    setRuns((r) => [stored, ...r])
    setTab('recent')
  }

  function handleAddShoe(name: string, brand: string) {
    const id =
      typeof crypto !== 'undefined' && crypto.randomUUID
        ? crypto.randomUUID()
        : `shoe-${Date.now()}`
    setShoes((list) => [...list, { id, name, brand: brand || undefined, mileage: 0 }])
  }

  return (
    <div className="rr-app">
      <header className="rr-header">
        <Logo />
      </header>
      <nav className="rr-tabs" aria-label="Main">
        {TAB_LABELS.map((t) => (
          <button
            key={t.id}
            type="button"
            className={`rr-tab ${tab === t.id ? 'active' : ''}`}
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </nav>
      <main className="rr-main">
        {tab === 'start' && <StartRunning activities={ACTIVITIES} onSave={handleSave} />}
        {tab === 'recent' && <RecentRuns runs={runs} />}
        {tab === 'shoes' && <ShoesTab shoes={shoes} onAdd={handleAddShoe} />}
        {tab === 'calendar' && <CalendarTab runs={runs} />}
      </main>
    </div>
  )
}
