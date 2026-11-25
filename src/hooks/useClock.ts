import { useEffect, useState } from 'react'

function stamp(date: Date, timeZone: string): string {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(date)
}

/** Monospace clock printed beside the location label, so it shows that place's
 *  time rather than the visitor's. */
export function useClock(timeZone: string): string {
  const [time, setTime] = useState(() => stamp(new Date(), timeZone))

  useEffect(() => {
    const timer = setInterval(() => setTime(stamp(new Date(), timeZone)), 1000)
    return () => clearInterval(timer)
  }, [timeZone])

  return time
}
