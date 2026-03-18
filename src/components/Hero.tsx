import type { JSX } from "react"
import myPhoto from "../assets/images/background/myPhoto.png"
import logo from "../assets/images/illustration/Logo.png"
import indeed from "../assets/images/illustration/icons8-indeed.svg"

interface HeroProps {
  onAudioPlay: () => void
}

const navItems = [
  { label: 'home', href: '#about' },
  { label: 'about', href: '#about' },
  { label: 'portfolio', href: '#portfolio' },
  { label: 'services', href: '#services' },
  { label: 'project', href: '#project' },
  { label: 'contact', href: '#contact' },
]

export default function Hero({ onAudioPlay }: HeroProps): JSX.Element {
  return (
    <header className="overflow-hidden">
      <section className="header" id="header">
        <nav className="nav-bar">
          <div className="container mx-auto px-4">
            <div className="flex flex-wrap items-center justify-between">
              <div className="logo mr-3 xl:mr-5">
                <a href="#about" className="inline-block">
                  <img src={logo} alt="Logo" className="header-logo" />
                </a>
              </div>
              <div className="hidden md:inline-block mr-4">
                <ul className="m-0 p-0">
                  <li className="list-none">
                    <a href="#" className="header-mail">manojrpatil1000@gmail.com</a>
                  </li>
                </ul>
              </div>
              <div className="hidden lg:inline-block ml-auto header-menu-list">
                <ul className="p-0 m-0 flex">
                  {navItems.map((item, i) => (
                    <li key={i} className="list-none">
                      <a
                        href={item.href}
                        onClick={onAudioPlay}
                        className={`menu-list-anchor ${i === 0 ? 'active-anchor' : 'hover-anchor'}`}
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="header-button-div hidden xl:block">
                <a href="#contact" className="header-btn no-underline" onClick={onAudioPlay}>
                  Connect with me!
                </a>
              </div>
              <div className="ml-4 lg:hidden">
                <div className="flex">
                  <i className="fa-solid fa-bars menu-icon" />
                </div>
              </div>
            </div>
          </div>
        </nav>

        <section className="hero-section" id="about">
          <div className="intro-text">
            <svg viewBox="0 0 1320 300">
              <text x="50%" y="50%" textAnchor="middle" className="animate-stroke">
                HI
              </text>
            </svg>
          </div>
          <div className="container mx-auto px-4">
            <div className="flex flex-wrap -mx-3">
              <div className="w-full md:w-1/2 px-3 lg:mt-5 flex justify-center">
                <div className="hero-content-box">
                  <span className="hero-content-span">I am Manoj Patil</span>
                  <h1 className="hero-content-h1">
                    Software <br />developer
                  </h1>

                  {/* Mobile image */}
                  <div className="hero-img-div text-center md:hidden">
                    <img src={myPhoto} alt="Manoj Patil" className="hero-img" />
                  </div>

                  <p className="hero-content-para">
                    Building scalable, efficient, and user-focused software solutions across modern web technologies.
                  </p>

                  <div className="button-box flex flex-wrap items-center">
                    <a href="/pdf/ManojPatil_7083260649.pdf" target="_blank" className="new-btn" onClick={onAudioPlay}>
                      <span className="btn-span"></span>
                      <span>Resume</span>
                      <span className="btn-icon">
                        <i className="fa-solid fa-briefcase"></i>
                      </span>
                    </a>
                    <ul className="p-0 m-0 social-ul">
                      <li className="list-none">
                        <a href="https://www.linkedin.com/in/manojpatil10/" target="_blank" rel="noreferrer" className="social-icons" title="LinkedIn">
                          <i className="bi bi-linkedin social-i"></i>
                          <span className="social-icon-span"></span>
                        </a>
                      </li>
                      <li className="list-none">
                        <a href="https://github.com/Manojpatil10" target="_blank" rel="noreferrer" className="social-icons" title="GitHub">
                          <i className="bi bi-github social-i"></i>
                          <span className="social-icon-span"></span>
                        </a>
                      </li>
                      <li className="list-none">
                        <a href="https://www.hackerrank.com/profile/manojrpatil1000" target="_blank" rel="noreferrer" className="social-icons" title="Hackerrank">
                          <i className="fa-brands fa-hackerrank social-i social-i2"></i>
                          <span className="social-icon-span"></span>
                        </a>
                      </li>
                      <li className="list-none">
                        <a href="https://profile.indeed.com/p/manojp-9pxynph" className="social-icons" target="_blank" rel="noreferrer" title="Indeed">
                          <img src={indeed} alt="Indeed" className="indeed-img" />
                          <img src={indeed} alt="Indeed" className="indeed-img1" />
                          <span className="social-icon-span"></span>
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Desktop image */}
              <div className="w-full md:w-1/2 px-3 hidden md:flex justify-center items-center">
                <div className="hero-img-div">
                  <img src={myPhoto} alt="Manoj Patil" className="hero-img" />
                </div>
              </div>
            </div>
          </div>
        </section>
      </section>
    </header>
  )
}
