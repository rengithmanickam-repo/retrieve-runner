import type { ActivityId } from '../types'

/** Rough kcal per mile by activity (demo formula). */
const CAL_PER_MILE: Record<ActivityId, number> = {
  treadmill_walk: 65,
  outdoor_walk: 70,
  indoor_run: 105,
  outdoor_run: 110,
  marathon: 115,
}

export function estimateCalories(activityId: ActivityId, miles: number): number {
  return Math.round(CAL_PER_MILE[activityId] * miles)
}

/** “Muscles” as a fun cumulative stat from training load. */
export function musclesFromCalories(calories: number): number {
  return Math.max(1, Math.round(calories / 18))
}
