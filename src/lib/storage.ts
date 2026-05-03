import type { Shoe, StoredRun } from '../types'

const RUNS_KEY = 'retrieve_runner_runs_v1'
const SHOES_KEY = 'retrieve_runner_shoes_v1'

export function loadRuns(): StoredRun[] {
  try {
    const raw = localStorage.getItem(RUNS_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as StoredRun[]
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function saveRuns(runs: StoredRun[]) {
  localStorage.setItem(RUNS_KEY, JSON.stringify(runs))
}

export function loadShoes(): Shoe[] {
  try {
    const raw = localStorage.getItem(SHOES_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as Shoe[]
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function saveShoes(shoes: Shoe[]) {
  localStorage.setItem(SHOES_KEY, JSON.stringify(shoes))
}
