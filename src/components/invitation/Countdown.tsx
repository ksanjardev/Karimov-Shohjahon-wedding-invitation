import { useEffect, useState } from 'react'
import { parseWeddingDate, getCountdown, padTime } from '../../utils/dateUtils'

interface CountdownProps {
  className?: string
  variant?: 'light' | 'dark'
}

export function Countdown({ className = '', variant = 'light' }: CountdownProps) {
  const isDark = variant === 'dark'
  const targetDate = parseWeddingDate()
  const [values, setValues] = useState(() => getCountdown(targetDate))

  useEffect(() => {
    const interval = setInterval(() => {
      setValues(getCountdown(targetDate))
    }, 1000)
    return () => clearInterval(interval)
  }, [targetDate])

  const units = [
    { label: 'Days', value: values.days },
    { label: 'Hours', value: values.hours },
    { label: 'Minutes', value: values.minutes },
    { label: 'Seconds', value: values.seconds },
  ]

  if (values.isPast) {
    return (
      <p className={`font-serif text-xl italic ${isDark ? 'text-champagne' : 'text-champagne'} ${className}`}>
        Today is the day.
      </p>
    )
  }

  return (
    <div className={`grid grid-cols-4 gap-3 sm:gap-6 ${className}`}>
      {units.map((unit) => (
        <div key={unit.label} className="flex flex-col items-center">
          <span className={`font-serif text-3xl sm:text-5xl md:text-6xl font-light tabular-nums ${isDark ? 'text-ivory' : 'text-charcoal'}`}>
            {unit.label === 'Days' ? unit.value : padTime(unit.value)}
          </span>
          <span className={`mt-2 font-sans text-[9px] sm:text-[10px] uppercase tracking-ultra ${isDark ? 'text-ivory/50' : 'text-stone'}`}>
            {unit.label}
          </span>
        </div>
      ))}
    </div>
  )
}
