import { useEffect, useRef, type JSX } from 'react'

interface CircleElement extends HTMLDivElement {
  x: number
  y: number
}

const colors: string[] = [
  '#8750f7', '#9560f8', '#a170fa', '#ae80fb', '#b98ffc',
  '#c49ffd', '#cfaffd', '#d9bffe', '#e3cfff', '#eddfff',
]

export default function Cursor(): JSX.Element {
  const circleRefs = useRef<CircleElement[]>([])

  useEffect(() => {
    const coords = { x: 0, y: 0 }
    const circles = circleRefs.current

    circles.forEach((circle, i) => {
      circle.x = 0
      circle.y = 0
      circle.style.backgroundColor = colors[i % colors.length]
    })

    const onMouseMove = (e: MouseEvent): void => {
      coords.x = e.pageX
      coords.y = e.pageY
    }
    window.addEventListener('mousemove', onMouseMove)

    let animId: number
    function animateCircles(): void {
      let x = coords.x
      let y = coords.y
      circles.forEach((circle, index) => {
        circle.style.left = x - 12 + 'px'
        circle.style.top = y - 12 + 'px'
        circle.style.scale = String((circles.length - index) / circles.length)
        circle.x = x
        circle.y = y
        const next = circles[index + 1] ?? circles[0]
        x += (next.x - x) * 0.3
        y += (next.y - y) * 0.3
      })
      animId = requestAnimationFrame(animateCircles)
    }
    animateCircles()

    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      cancelAnimationFrame(animId)
    }
  }, [])

  return (
    <div className="cursor-div">
      {Array.from({ length: 10 }).map((_, i) => (
        <div
          key={i}
          className="circle"
          ref={(el) => {
            if (el) circleRefs.current[i] = el as CircleElement
          }}
        />
      ))}
    </div>
  )
}
