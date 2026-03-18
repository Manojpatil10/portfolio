import { useEffect, useRef, useState, type JSX } from 'react'
import Loader from './components/Loader'
import Cursor from './components/Cursor'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import Projects from './components/Projects'
import Resume from './components/Resume'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App(): JSX.Element {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [muted, setMuted] = useState<boolean>(false)
  const [scrollPercent, setScrollPercent] = useState<number>(0)

  useEffect(() => {
    const handleScroll = (): void => {
      const pos = document.documentElement.scrollTop
      const height =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight
      setScrollPercent(height > 0 ? Math.round((pos * 100) / height) : 0)
    }
    window.addEventListener('scroll', handleScroll)
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleAudioPlay = (): void => {
    if (!muted && audioRef.current) {
      audioRef.current.currentTime = 0
      audioRef.current.play().catch(() => { })
    }
  }

  const scrollToTop = (): void => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      <Loader />
      <Cursor />

      {/* scroll-to-top button */}
      <div className="scrolltop">
        <button className="scroll-btn" onClick={scrollToTop} aria-label="Scroll to top">
          <i className="fa-solid fa-arrow-up"></i>
        </button>
      </div>

      {/* mute button */}
      <div className="muteBtn">
        <span className="mute-btn" onClick={() => setMuted((m) => !m)}>
          {muted
            ? <i className="bi bi-volume-mute-fill"></i>
            : <i className="bi bi-volume-up-fill"></i>
          }
        </span>
      </div>

      {/* scroll progress ring */}
      <div
        id="progress"
        style={{
          background: `conic-gradient(#8750f7 ${scrollPercent}%, #050709 ${scrollPercent}%)`,
        }}
      >
        <span id="progress-value">{scrollPercent}%</span>
      </div>

      {/* click-sound audio */}
      <audio ref={audioRef}>
        <source src="/sound/mixkit-select-click-1109.wav" type="audio/mpeg" />
      </audio>

      <Navbar onAudioPlay={handleAudioPlay} />

      <section className="wrapper">
        <Hero onAudioPlay={handleAudioPlay} />
        <main>
          <Services />
          <Projects />
          <Resume />
          <Contact />
        </main>
        <Footer />
      </section>
    </>
  )
}