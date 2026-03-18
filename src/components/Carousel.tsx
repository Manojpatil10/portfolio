import { useState, useEffect, type JSX } from 'react'
import type { CarouselProps } from '../types'

export default function Carousel({ images }: CarouselProps): JSX.Element {
  const [current, setCurrent] = useState<number>(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((c) => (c + 1) % images.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [images.length])

  // const prev = (): void => setCurrent((c) => (c - 1 + images.length) % images.length)
  // const next = (): void => setCurrent((c) => (c + 1) % images.length)

  return (
    <div className="carousel-container">
      <div
        className="carousel-track"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {images.map((img, i) => (
          <div key={i} className="project-img p-3" style={{ minWidth: '100%' }}>
            <img src={img} alt={`slide-${i}`} className="w-full" />
          </div>
        ))}
      </div>

      {images.length > 1 && (
        <>
          {/* <button className="carousel-btn carousel-prev" onClick={prev} aria-label="Previous">
            <i className="bi bi-chevron-left" />
          </button>
          <button className="carousel-btn carousel-next" onClick={next} aria-label="Next">
            <i className="bi bi-chevron-right" />
          </button> */}
          <div className="carousel-dots">
            {images.map((_, i) => (
              <div
                key={i}
                className={`carousel-dot ${i === current ? 'active' : ''}`}
                onClick={() => setCurrent(i)}
              />
            ))}
          </div>
        </>
      )}
    </div>
  )
}
