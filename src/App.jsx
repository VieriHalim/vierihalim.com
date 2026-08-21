import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Navbar from './components/Navbar'
import Watermark from './components/Watermark'
import Home from './sections/Home'
import About from './sections/About'
import Expertise from './sections/Expertise'
import Experience from './sections/Experience'
import Contact from './sections/Contact'

export default function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 2600)
    console.log(
      '%c VIERI HALIM — OFFICIAL PORTFOLIO ',
      'background:#0b5cff;color:white;font-size:16px;font-weight:700;padding:10px 14px;border-radius:8px'
    )
    console.log('© 2026 Vieri Halim. Source attribution embedded by the site owner.')
    return () => clearTimeout(t)
  }, [])

  return (
    <main>
      <AnimatePresence>
        {loading && (
          <motion.div
            className="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.04, filter: 'blur(10px)' }}
            transition={{ duration: .7 }}
          >
            <motion.div
              className="loader-orb"
              initial={{ scale: .7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: .8 }}
            />
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: .2, duration: .8 }}
            >
              VIERI HALIM
            </motion.h1>
            <motion.div className="loader-line">
              <motion.span
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ duration: 2.1, ease: 'easeInOut' }}
              />
            </motion.div>
            <p>Digital Strategy • Technology • AI</p>
          </motion.div>
        )}
      </AnimatePresence>

      {!loading && (
        <>
          <Navbar />
          <Home />
          <About />
          <Expertise />
          <Experience />
          <Contact />
          <Watermark />
        </>
      )}
    </main>
  )
}
