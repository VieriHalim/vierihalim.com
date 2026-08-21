import Reveal from '../components/Reveal'

const exp = [
  ['Soreva: Network Club', 'AI Autonomous Systems', '2026 — Present'],
  ['Y Ventures Lab Pte. Ltd.', 'Digital Marketing Strategist', '2026'],
  ['Google Indonesia', 'Student Ambassador', '2025 — 2026'],
  ['Popsurvey by Populix', 'Campus Ambassador', '2025 — 2026'],
  ['FLOQ', 'Ambassador', '2025 — 2026'],
  ['Komunitas SatuPersen Jakarta', 'Social Media Management', '2024 — Present'],
  ['Motion Ime', 'Media Partnership', '2024 — Present'],
]

export default function Experience() {
  return (
    <section id="experience" className="section content-section">
      <Reveal><div className="section-label">03 / EXPERIENCE</div></Reveal>
      <Reveal><h2>Selected experience across <span>AI, marketing, and community.</span></h2></Reveal>
      <div className="timeline">
        {exp.map(([company, role, year], i) => (
          <Reveal key={company} delay={i * .04}>
            <div className="timeline-row">
              <span className="idx">{String(i + 1).padStart(2, '0')}</span>
              <div><h3>{company}</h3><p>{role}</p></div>
              <span className="year">{year}</span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
