import { useState, useEffect, type JSX } from 'react'

export default function Loader(): JSX.Element | null {
  const [visible, setVisible] = useState<boolean>(true)

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 1200)
    return () => clearTimeout(timer)
  }, [])

  if (!visible) return null

  return (
    <div className="loading">
      <div className="loading-text">
        {'LOADING'.split('').map((char, i) => (
          <span key={i}>{char}</span>
        ))}
      </div>
    </div>
  )
}
