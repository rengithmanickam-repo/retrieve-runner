export type ActivityId =
  | 'treadmill_walk'
  | 'outdoor_run'
  | 'indoor_run'
  | 'outdoor_walk'
  | 'marathon'

export interface ActivityDef {
  id: ActivityId
  label: string
}

export const ACTIVITIES: ActivityDef[] = [
  { id: 'treadmill_walk', label: 'Treadmill walk' },
  { id: 'outdoor_run', label: 'Outdoor run' },
  { id: 'indoor_run', label: 'Indoor run' },
  { id: 'outdoor_walk', label: 'Outdoor walk' },
  { id: 'marathon', label: 'Marathon' },
]

export type BadgeId = 'begginer' | 'ultimate' | 'fourk' | 'k100000'

export interface Shoe {
  id: string
  name: string
  brand?: string
  mileage: number
}

export interface StoredRun {
  id: string
  activityId: ActivityId
  startedAt: string
  endedAt: string
  durationSeconds: number
  miles: number
  calories: number
  muscles: number
  badges: BadgeId[]
  routePoints: [number, number][]
}
