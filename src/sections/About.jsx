import Reveal from '../components/Reveal'

export default function About() {
  return (
    <section id="about" className="section content-section">
      <Reveal>
        <div className="section-label">01 / ABOUT</div>
      </Reveal>
      <div className="two-col">
        <Reveal>
          <h2>Strategy at the intersection of <span>technology and people.</span></h2>
        </Reveal>
        <Reveal delay={.12}>
          <div className="body-copy">
            <p>
              I am an Information Systems student and digital practitioner focused on building practical, measurable, and scalable digital solutions.
            </p>
            <p>
              My work spans digital marketing, AI implementation, community development, data analysis, and technical support. I enjoy translating complex systems into clear experiences that help brands and organizations move faster.
            </p>
          </div>
        </Reveal>
      </div>
      <Reveal>
        <div className="stat-grid">
          <div><strong>AI</strong><span>Generative AI & Prompt Engineering</span></div>
          <div><strong>Data</strong><span>Performance & Quantitative Insights</span></div>
          <div><strong>Growth</strong><span>Digital Marketing & Community</span></div>
          <div><strong>Tech</strong><span>Web, IT & Digital Operations</span></div>
        </div>
      </Reveal>
    </section>
  )
}
