import client1 from '../../assets/client-1.png'
import client2 from '../../assets/client-2.png'
import client3 from '../../assets/client-3.png'
import client4 from '../../assets/client-4.png'
import client5 from '../../assets/client-5.png'
import client6 from '../../assets/client-6.jpg'
import './Client.css'

const clientProjects = [
  { image: client1, description: 'A professional featured in a client campaign' },
  { image: client2, description: 'A real estate client campaign' },
  { image: client3, description: 'A business meeting featured in a client campaign' },
  { image: client4, description: 'A city road featured in a client campaign' },
  { image: client5, description: 'A retail client campaign' },
  {
    image: client6,
    description: 'A makeup artist social media profile',
    isPortrait: true,
  },
]

function ProjectCards({ decorative = false }) {
  return (
    <div
      className="client-track-group"
      aria-hidden={decorative || undefined}
      role={decorative ? undefined : 'list'}
    >
      {clientProjects.map((project, index) => (
        <article
          className={`client-card${project.isPortrait ? ' client-card-portrait' : ''}`}
          key={project.image}
          role={decorative ? undefined : 'listitem'}
        >
          <img
            src={project.image}
            alt={decorative ? '' : project.description}
            loading="lazy"
          />
          <span className="client-card-index" aria-hidden="true">
            0{index + 1}
          </span>
        </article>
      ))}
    </div>
  )
}

function Client() {
  return (
    <section className="client-section" id="clients" aria-labelledby="client-title">
      <header className="client-heading">
        <p className="client-eyebrow">CLIENT SHOWCASE</p>
        <h2 id="client-title">
          Great stories, <span>built together.</span>
        </h2>
        <p className="client-intro">
          A look at some of the people, places, and brands we have helped bring
          to life.
        </p>
      </header>

      <div className="client-showcase" aria-label="Selected client projects">
        <div className="client-track">
          <ProjectCards />
          <ProjectCards decorative />
        </div>
      </div>
    </section>
  )
}

export default Client