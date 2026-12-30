import { useEffect, useState } from 'react'

export default function useCountdown(expiresAt) {
  const [now, setNow] = useState(Date.now)

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(timer)
  }, [])

  const seconds = Math.max(0, Math.ceil((expiresAt - now) / 1000))
  const minutesPart = String(Math.floor(seconds / 60)).padStart(2, '0')
  const secondsPart = String(seconds % 60).padStart(2, '0')
  return { seconds, time: `${minutesPart}:${secondsPart}`, setNow }
}
