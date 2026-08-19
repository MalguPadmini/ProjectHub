import { seedState } from '../data/mockData'

const KEY = 'projectforge-state-v2'

export function loadState() {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return structuredClone(seedState)
    return { ...structuredClone(seedState), ...JSON.parse(raw) }
  } catch {
    return structuredClone(seedState)
  }
}

export function saveState(state) {
  localStorage.setItem(KEY, JSON.stringify(state))
}

export function clearState() {
  localStorage.removeItem(KEY)
}
