import { ArrowUpRight } from 'lucide-react'
import Reveal from '../components/Reveal'

export default function Contact() {
  return (
    <section id="contact" className="section contact">
      <Reveal>
        <div className="section-label">04 / CONTACT</div>
        <h2>Have an idea worth building?</h2>
        <p>For collaborations, digital projects, consulting, or professional opportunities.</p>
        <a className="contact-link" href="mailto:contact@vierihalim.com">
          contact@vierihalim.com <ArrowUpRight/>
        </a>
      </Reveal>

      <footer>
        <div className="footer-mark">VH.</div>
        <div className="footer-copy">
          <strong>Vieri Halim</strong>
          <span>Digital Strategy • Technology • AI</span>
        </div>
        <div className="footer-owner">
          © 2026 Vieri Halim.<br/>All rights reserved.
        </div>
      </footer>
    </section>
  )
}
