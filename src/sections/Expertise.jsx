import { Bot, ChartNoAxesCombined, Code2, Megaphone, Network, Users } from 'lucide-react'
import Reveal from '../components/Reveal'

const items = [
  [Megaphone, 'Digital Strategy', 'Brand positioning, campaign planning, content direction, and performance-oriented execution.'],
  [Bot, 'Generative AI', 'Prompt engineering, AI-assisted workflows, productivity systems, and practical implementation.'],
  [ChartNoAxesCombined, 'Data & Performance', 'Measurement frameworks, reporting, insight generation, and decision support.'],
  [Users, 'Community Growth', 'Community operations, moderation, engagement strategy, partnerships, and audience development.'],
  [Code2, 'Technology', 'Web development, IT support, technical troubleshooting, and digital infrastructure.'],
  [Network, 'Integrated Growth', 'Connecting technology, marketing, operations, and community into one scalable system.'],
]

export default function Expertise() {
  return (
    <section id="expertise" className="section content-section alt">
      <Reveal><div className="section-label">02 / EXPERTISE</div></Reveal>
      <Reveal><h2 className="wide-title">Capabilities built for modern digital organizations.</h2></Reveal>
      <div className="card-grid">
        {items.map(([Icon, title, text], i) => (
          <Reveal key={title} delay={i * .05}>
            <article className="expert-card">
              <Icon size={28}/>
              <h3>{title}</h3>
              <p>{text}</p>
              <span>0{i + 1}</span>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
