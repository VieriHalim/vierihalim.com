import { ArrowDownRight, Github, Instagram, Linkedin, Mail } from 'lucide-react'
import { motion } from 'framer-motion'
import Reveal from '../components/Reveal'

export default function Home() {
  return (
    <section id="home" className="hero section">
      <div className="grid-noise" />
      <div className="hero-glow glow-one" />
      <div className="hero-glow glow-two" />

      <div className="hero-copy">
        <motion.div
          className="eyebrow"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: .7 }}
        >
          Digital Strategist • Tech Specialist
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: .85, delay: .1 }}
        >
          Building digital experiences that move <span>ideas forward.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: .8, delay: .35 }}
        >
          I work across digital strategy, technology, generative AI, data-driven marketing, and community-led growth—bridging technical operations with brand visibility.
        </motion.p>

        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: .5 }}
        >
          <a className="btn primary" href="mailto:contact@vierihalim.com">
            Start a conversation <ArrowDownRight size={18}/>
          </a>
          <a className="btn ghost" href="#about">Explore portfolio</a>
        </motion.div>

        <motion.div
          className="social-row"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: .7 }}
        >
          <a href="mailto:contact@vierihalim.com" aria-label="Email"><Mail /></a>
          <a href="https://www.instagram.com/vierihalim" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram /></a>
          <a href="https://www.linkedin.com/in/vierihalim/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a>
          <a href="https://github.com/" target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a>
        </motion.div>
      </div>

      <Reveal className="hero-card" delay={.25}>
        <div className="monogram">VH</div>
        <div>
          <p>Currently focused on</p>
          <h3>Digital Strategy, AI & Technology</h3>
        </div>
        <div className="hero-card-bottom">
          <span>Jakarta, Indonesia</span>
          <span>2026</span>
        </div>
      </Reveal>
    </section>
  )
}
