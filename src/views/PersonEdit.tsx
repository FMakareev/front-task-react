import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { MAX_AGE_HOURS, useStore } from '@/store'
import NumericInput from '@/components/NumericInput'

export default function PersonEdit() {
  const { id } = useParams<{ id: string }>()
  const numericId = Number(id)
  const person = useStore((state) => state.people.find((p) => p.id === numericId))
  const updatePersonAge = useStore((state) => state.updatePersonAge)
  const [isFocused, setIsFocused] = useState(false)

  if (!person) {
    return (
      <div className="p-4">
        <p className="text-gray-600">Person not found</p>
        <Link to="/" className="text-violet-600 hover:underline text-sm">
          Back to list
        </Link>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-4">
      <Link to="/" className="text-violet-600 hover:underline text-sm">
        &larr; Back
      </Link>

      <div className="flex items-center gap-3">
        {/* Avatar Container with focus border */}
        <div className="relative flex items-center justify-center w-22 h-22">
          {isFocused && (
            <div className="absolute inset-0 border border-violet-500 rounded-full pointer-events-none" />
          )}
          <img src="/img.png" alt={person.name} className="w-20 h-20 rounded-full object-cover" />
        </div>

        <div className="flex flex-col gap-3">
          <label
            htmlFor="hours-input"
            className={`block text-base h-4 font-bold tracking-wide transition-colors ${
              isFocused ? 'text-violet-500' : 'text-gray-700'
            }`}
          >
            {person.name.toUpperCase()} IS
          </label>
          <div className="flex items-center gap-2">
            <NumericInput
              id="hours-input"
              value={person.ageInHours}
              onChange={(val) => updatePersonAge(numericId, val)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              max={MAX_AGE_HOURS}
              placeholder="0"
            />
            <span className="text-gray-600">hours old</span>
          </div>
        </div>
      </div>
    </div>
  )
}
