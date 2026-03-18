import type { JSX } from "react"
import indeed from "../assets/images/illustration/icons8-indeed.svg"
import logo from "../assets/images/illustration/Logo.png"

interface FooterLink {
  label: string
  href: string
}

const footerLinks: FooterLink[] = [
  { label: 'about', href: '#header' },
  { label: 'services', href: '#services' },
  { label: 'portfolio', href: '#portfolio' },
  { label: 'contact', href: '#contact' },
]

export default function Footer(): JSX.Element {
  return (
    <footer>
      <section className="footer">
        <div className="container mx-auto px-4">

          {/* social icons */}
          <div className="footer-contact">
            <ul className="p-0 m-0 flex justify-center gap-3">
              <li className="list-none">
                <a href="https://www.linkedin.com/in/manojpatil10/" target="_blank" rel="noreferrer" className="social-icons">
                  <i className="bi bi-linkedin social-i"></i>
                  <span className="social-icon-span"></span>
                </a>
              </li>
              <li className="list-none">
                <a href="https://github.com/Manojpatil10" target="_blank" rel="noreferrer" className="social-icons">
                  <i className="bi bi-github social-i"></i>
                  <span className="social-icon-span"></span>
                </a>
              </li>
              <li className="list-none">
                <a href="https://www.hackerrank.com/profile/manojrpatil1000" target="_blank" rel="noreferrer" className="social-icons">
                  <i className="fa-brands fa-hackerrank social-i social-i2"></i>
                  <span className="social-icon-span"></span>
                </a>
              </li>
              <li className="list-none">
                <a href="https://profile.indeed.com/p/manojp-9pxynph" target="_blank" rel="noreferrer" className="social-icons" title="Indeed">
                  <img src={indeed} alt="Indeed" className="indeed-img" />
                  <img src={indeed} alt="Indeed" className="indeed-img1" />
                  <span className="social-icon-span"></span>
                </a>
              </li>
            </ul>
          </div>

          {/* logo */}
          <div className="footer-logo-div flex justify-center">
            <a href="#header" className="inline-block">
              <img
                src={logo}
                alt="Logo"
                className="header-logo footer-logo"
              />
            </a>
          </div>

          {/* nav links */}
          <div className="footer-menu">
            <ul className="p-0 m-0 flex justify-center flex-wrap gap-3">
              {footerLinks.map(({ label, href }) => (
                <li key={label} className="list-none mb-2">
                  <a href={href}>{label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* copyright */}
          <div className="copy-text pt-4 text-center">
            <p>Copyright &copy; Manoj Patil 2025 - 2026 All rights reserved</p>
          </div>

        </div>
      </section>
    </footer>
  )
}
