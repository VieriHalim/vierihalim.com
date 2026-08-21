import { useEffect } from 'react'

const ID = 'vieri-owner-watermark'

export default function Watermark() {
  useEffect(() => {
    const ensure = () => {
      if (!document.getElementById(ID)) {
        const mark = document.createElement('div')
        mark.id = ID
        mark.className = 'owner-watermark'
        mark.setAttribute('data-owner', 'Vieri Halim')
        mark.innerHTML = '© 2026 <a href="https://vierihalim.com" target="_blank" rel="noreferrer">Vieri Halim</a>'
        document.body.appendChild(mark)
      }
    }

    ensure()
    const observer = new MutationObserver(ensure)
    observer.observe(document.body, { childList: true, subtree: true })
    return () => observer.disconnect()
  }, [])

  return null
}
