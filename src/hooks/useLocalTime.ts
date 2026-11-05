import { useEffect, useState } from 'react'

function stamp(date: Date): string {
  return new Intl.DateTimeFormat('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(date)
}

/** Monospace clock used in the header and footer. */
export function useLocalTime(): string {
  const [time, setTime] = useState(() => stamp(new Date()))

  useEffect(() => {
    const timer = setInterval(() => setTime(stamp(new Date())), 1000)
    return () => clearInterval(timer)
  }, [])

  return time
}
