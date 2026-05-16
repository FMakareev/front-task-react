import { create } from 'zustand'

export interface Person {
  id: number
  name: string
  ageInHours: number
}

interface AppState {
  people: Person[]
  minimumAgeInMonths: number
  updatePersonAge: (id: number, ageInHours: number) => void
  setMinimumAgeInMonths: (months: number) => void
}

export const MAX_AGE_HOURS = 1_000_000
export const MAX_MIN_AGE_MONTHS = 1_200

export const useStore = create<AppState>((set) => ({
  people: [
    { id: 1, name: 'Alice', ageInHours: 262800 },
    { id: 2, name: 'Bob', ageInHours: 350400 },
    { id: 3, name: 'Charlie', ageInHours: 219000 },
  ],
  minimumAgeInMonths: 0,
  updatePersonAge: (id, ageInHours) =>
    set((state) => ({
      people: state.people.map((p) =>
        p.id === id ? { ...p, ageInHours: Math.max(0, Math.min(ageInHours, MAX_AGE_HOURS)) } : p
      ),
    })),
  setMinimumAgeInMonths: (months) =>
    set({ minimumAgeInMonths: Math.max(0, Math.min(months, MAX_MIN_AGE_MONTHS)) }),
}))
