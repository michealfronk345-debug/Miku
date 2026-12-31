"use client"

import { useSyncExternalStore } from "react"

const STORAGE_KEY = "fr-bulletin-unlocked"
const listeners = new Set<() => void>()

function readUnlocked() {
  const value = Number(window.localStorage.getItem(STORAGE_KEY))
  return Number.isFinite(value) && value >= 1 ? value : 1
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  window.addEventListener("storage", listener)
  return () => {
    listeners.delete(listener)
    window.removeEventListener("storage", listener)
  }
}

export function unlockIssue(number: number) {
  if (number <= readUnlocked()) return
  window.localStorage.setItem(STORAGE_KEY, String(number))
  listeners.forEach((listener) => listener())
}

export function resetProgress() {
  window.localStorage.removeItem(STORAGE_KEY)
  listeners.forEach((listener) => listener())
}

/** Highest unlocked issue number, or null during server render. */
export function useUnlockedIssue() {
  return useSyncExternalStore(subscribe, readUnlocked, () => null)
}
