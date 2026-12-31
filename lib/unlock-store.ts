"use client"

import { useSyncExternalStore } from "react"

const STORAGE_KEY = "fr-bulletin-unlocked"
const listeners = new Set<() => void>()

function getUnlocked() {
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

export function unlockBulletin(number: number) {
  if (number <= getUnlocked()) return
  window.localStorage.setItem(STORAGE_KEY, String(number))
  listeners.forEach((l) => l())
}

export function relockAll() {
  window.localStorage.removeItem(STORAGE_KEY)
  listeners.forEach((l) => l())
}

export function useUnlocked() {
  return useSyncExternalStore(subscribe, getUnlocked, () => null)
}
