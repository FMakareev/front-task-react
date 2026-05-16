import { ChangeEvent, useState, useEffect, useRef, useLayoutEffect } from 'react'

interface NumericInputProps {
  id?: string
  value: number
  onChange: (value: number) => void
  onFocus?: () => void
  onBlur?: () => void
  placeholder?: string
  className?: string
  max?: number
}

const formatValue = (val: number | string): string => {
  const s = val.toString().replace(/\D/g, '')
  if (s === '') return ''
  return s.replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
}

const NumericInput = ({
  id,
  value,
  onChange,
  onFocus,
  onBlur,
  placeholder = '0',
  className = '',
  max,
}: NumericInputProps) => {
  const [displayValue, setDisplayValue] = useState(formatValue(value))
  const [inputWidth, setInputWidth] = useState(72)
  const inputRef = useRef<HTMLInputElement>(null)
  const measureRef = useRef<HTMLSpanElement>(null)
  const cursorPositionRef = useRef<number | null>(null)

  // Sync display value when prop value changes from outside
  useEffect(() => {
    const formatted = formatValue(value)
    const currentNumericValue = parseInt(displayValue.replace(/\s/g, ''), 10) || 0
    if (currentNumericValue !== value) {
      setDisplayValue(formatted)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value])

  // Restore cursor position after re-render
  useLayoutEffect(() => {
    if (inputRef.current && cursorPositionRef.current !== null) {
      inputRef.current.setSelectionRange(cursorPositionRef.current, cursorPositionRef.current)
      cursorPositionRef.current = null
    }
  })

  // Precise auto-sizing using a mirror element
  useLayoutEffect(() => {
    if (measureRef.current) {
      const contentWidth = measureRef.current.offsetWidth
      setInputWidth(Math.max(72, contentWidth + 26))
    }
  }, [displayValue])

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const input = e.target
    const originalValue = input.value
    const selectionStart = input.selectionStart || 0

    // Sanitize: get only digits
    const rawValue = originalValue.replace(/\D/g, '')
    let numericValue = rawValue === '' ? 0 : parseInt(rawValue, 10)

    // Apply MAX constraint if provided
    if (max !== undefined && numericValue > max) {
      numericValue = max
    }

    const newFormattedValue = formatValue(numericValue === 0 && rawValue === '' ? '' : numericValue)

    // Count digits to the left of the cursor before processing
    // (We use the sanitized version to find the intended digit position)
    const digitsToLeft = originalValue.slice(0, selectionStart).replace(/\D/g, '').length

    // Find the new cursor position
    let newCursorPos = 0
    let foundDigits = 0
    for (let i = 0; i < newFormattedValue.length; i++) {
      if (foundDigits === digitsToLeft) {
        newCursorPos = i
        break
      }
      if (/\d/.test(newFormattedValue[i])) {
        foundDigits++
      }
      newCursorPos = i + 1
    }

    // Special case: if we hit the max, the cursor should probably stay or move to end
    if (max !== undefined && parseInt(rawValue, 10) > max) {
      newCursorPos = newFormattedValue.length
    }

    cursorPositionRef.current = newCursorPos
    setDisplayValue(newFormattedValue)
    onChange(numericValue)
  }

  return (
    <div className="inline-block relative">
      <span
        ref={measureRef}
        className="invisible absolute whitespace-pre text-lg px-3 py-1 pointer-events-none"
        aria-hidden="true"
        style={{ fontVariantNumeric: 'tabular-nums' }}
      >
        {displayValue || placeholder}
      </span>

      <input
        ref={inputRef}
        id={id}
        type="text"
        inputMode="numeric"
        value={displayValue}
        onChange={handleChange}
        onFocus={onFocus}
        onBlur={onBlur}
        placeholder={placeholder}
        className={`border border-gray-300 rounded px-3 py-1 text-lg outline-none focus:border-violet-500 transition-colors ${className}`}
        style={{
          width: `${inputWidth}px`,
          fontVariantNumeric: 'tabular-nums',
        }}
      />
    </div>
  )
}

export default NumericInput
