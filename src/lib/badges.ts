import type { BadgeId } from '../types'

const BADGE_ORDER: BadgeId[] = ['begginer', 'ultimate', 'fourk', 'k100000']

export function computeBadges(miles: number, durationSeconds: number): BadgeId[] {
  const minutes = durationSeconds / 60
  const earned = new Set<BadgeId>()
  if (miles >= 1.5) earned.add('begginer')
  if (miles > 15) earned.add('ultimate')
  if (miles < 7.8) earned.add('fourk')
  if (minutes > 57) earned.add('k100000')
  return BADGE_ORDER.filter((b) => earned.has(b))
}

export const BADGE_LABELS: Record<BadgeId, string> = {
  begginer: 'The Begginer',
  ultimate: 'The Ultimate',
  fourk: 'The 4K',
  k100000: '100000K',
}
